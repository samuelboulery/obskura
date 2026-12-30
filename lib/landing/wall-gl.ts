import { RAMP } from './glyphs'

/**
 * Le mur du hero en WebGL2 : chaque image naît d'un champ de glyphes (la rampe
 * de luminance en JetBrains Mono), prend ses couleurs, devient mosaïque, puis
 * se subdivise jusqu'au pixel. Sous le pointeur, une loupe ramène l'image à
 * ses glyphes. À la fin, le canvas s'efface : c'est l'`<img>` du DOM qu'on
 * voit, intacte. Aucun filtre ne reste sur une image au repos.
 *
 * Un seul canvas pour les huit tuiles, une passe par tuile (viewport + scissor),
 * tout le calcul dans le fragment shader. La boucle ne tourne que pendant une
 * révélation ou tant que la loupe est ouverte.
 */

const VS = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main(){ vUv = aPos * .5 + .5; gl_Position = vec4(aPos, 0., 1.); }`

const FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex; uniform sampler2D uAtlas;
uniform vec2 uSize; uniform vec2 uMouse;
uniform float uP; uniform float uLens; uniform float uCell; uniform float uRadius; uniform float uRamp;
uniform vec3 uInk; uniform vec3 uBg;
out vec4 o;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 uv = vec2(vUv.x, 1. - vUv.y);
  vec2 px = uv * uSize;
  float lens = uLens * smoothstep(uRadius, uRadius * .3, distance(px, uMouse));
  float p = mix(uP, .46, lens);
  vec3 full = texture(uTex, uv).rgb;
  if (p >= .999) { o = vec4(full, 1.); return; }

  // La mosaïque se subdivise : 1, 1/2, 1/4, 1/8 de cellule, puis le pixel.
  float sub = floor(smoothstep(.7, .97, p) * 4.);
  float cell = uCell / exp2(sub);
  vec2 id = floor(px / cell);
  vec2 local = fract(px / cell);
  vec3 col = textureLod(uTex, (id + .5) * cell / uSize, log2(cell * float(textureSize(uTex, 0).x) / uSize.x)).rgb;
  float rnd = hash(id + sub * 17.);

  // Le glyphe de la rampe qui correspond à la luminance de la cellule.
  float lum = dot(col, vec3(.299, .587, .114));
  float idx = min(uRamp - 1., floor(pow(lum, .6) * uRamp));
  float glyph = texture(uAtlas, vec2((idx + local.x) / uRamp, local.y)).a;

  float appear = smoothstep(0., .1, p - rnd * .14 - uv.y * .08);
  float tint = smoothstep(.16, .44, p - rnd * .06);
  float square = smoothstep(.48, .66, p - rnd * .05);
  vec2 edge = min(local, 1. - local) * cell;
  float gap = smoothstep(.3, 1.1, min(edge.x, edge.y)) * step(3., cell) + step(cell, 3.);
  float a = mix(glyph, gap, square) * appear;
  vec3 c = mix(uBg, mix(uInk * (.35 + lum), col, tint), a);
  o = vec4(mix(c, full, smoothstep(.93, .999, p)), 1.);
}`

const REVEAL_MS = 1500
const STAGGER_MS = 85
const LENS_MS = 260
/** Taille d'une cellule de glyphe, en pixels CSS. */
const CELL = 13
const RADIUS = 120

export type Rgb = [number, number, number]

interface Tile {
  tex: WebGLTexture | null
  /** Instant de départ de la révélation ; `Infinity` : rien à révéler encore. */
  start: number
  /** Compte les images reçues : un décodage dépassé par le suivant est jeté. */
  turn: number
}

export interface WallGl {
  /** Une image vient de se charger pour la tuile `i` : la révélation repart. */
  setImage(i: number, img: HTMLImageElement): void
  /** Position du pointeur en pixels CSS dans le mur, ou `null` quand il sort. */
  pointer(at: { x: number; y: number } | null): void
  destroy(): void
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('WebGL : shader non créé')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(`WebGL : ${gl.getShaderInfoLog(shader) ?? 'compilation refusée'}`)
  }
  return shader
}

/** La rampe dessinée une fois en 2D : un glyphe par case carrée, en alpha. */
function rampAtlas(fontFamily: string): HTMLCanvasElement {
  const size = 64
  const atlas = document.createElement('canvas')
  atlas.width = size * RAMP.length
  atlas.height = size
  const ctx = atlas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponible')
  ctx.font = `800 ${size * 0.86}px ${fontFamily}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff'
  ;[...RAMP].forEach((ch, i) => ctx.fillText(ch, (i + 0.5) * size, size * 0.54))
  return atlas
}

/** `null` si WebGL2 manque : la page garde alors son dévoilement en CSS. */
export function createWallGl(
  canvas: HTMLCanvasElement,
  /** Les tuiles du mur, relues à chaque image : React les remonte à chaque changement de prompt. */
  tileEls: () => HTMLElement[],
  colors: { ink: Rgb; bg: Rgb; fontFamily: string }
): WallGl | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true })
  if (!gl) return null

  const program = gl.createProgram()
  if (!program) return null
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VS))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FS))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`WebGL : ${gl.getProgramInfoLog(program) ?? 'édition de liens refusée'}`)
  }
  gl.useProgram(program)
  const u = (name: string) => gl.getUniformLocation(program, name)
  const loc = {
    size: u('uSize'), mouse: u('uMouse'), p: u('uP'), lens: u('uLens'), cell: u('uCell'), radius: u('uRadius'),
  }
  gl.uniform1i(u('uTex'), 0)
  gl.uniform1i(u('uAtlas'), 1)
  gl.uniform1f(u('uRamp'), RAMP.length)
  gl.uniform3fv(u('uInk'), colors.ink)
  gl.uniform3fv(u('uBg'), colors.bg)

  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const atlas = gl.createTexture()
  gl.activeTexture(gl.TEXTURE1)
  gl.bindTexture(gl.TEXTURE_2D, atlas)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, rampAtlas(colors.fontFamily))
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.activeTexture(gl.TEXTURE0)
  gl.enable(gl.SCISSOR_TEST)

  const tiles: Tile[] = tileEls().map(() => ({ tex: null, start: Infinity, turn: 0 }))
  let dead = false
  let dpr = 1
  // La dernière position connue reste : la loupe se referme là où le pointeur est sorti.
  let mouse = { x: -1e5, y: -1e5 }
  let over = false
  let lens = 0
  let raf = 0
  let last = 0

  const fit = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = Math.round(canvas.clientWidth * dpr)
    const h = Math.round(canvas.clientHeight * dpr)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
  }

  const frame = (now: number) => {
    raf = 0
    const dt = last ? now - last : 16
    last = now
    lens = Math.max(0, Math.min(1, lens + ((over ? 1 : -1) * dt) / LENS_MS))
    fit()
    const box = canvas.getBoundingClientRect()
    gl.scissor(0, 0, canvas.width, canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)

    let busy = lens > 0
    const els = tileEls()
    for (const [i, tile] of tiles.entries()) {
      const el = els[i]
      if (!tile.tex || !el) continue
      const p = Math.max(0, Math.min(1, (now - tile.start) / REVEAL_MS))
      if (p < 1) busy = true
      // Avant son tour, la tuile ne montre rien : le fond couvre l'image du DOM.
      const r = el.getBoundingClientRect()
      const x = (r.left - box.left) * dpr
      const y = (r.top - box.top) * dpr
      const inside =
        lens > 0 && mouse.x * dpr > x - RADIUS * dpr && mouse.x * dpr < x + r.width * dpr + RADIUS * dpr &&
        mouse.y * dpr > y - RADIUS * dpr && mouse.y * dpr < y + r.height * dpr + RADIUS * dpr
      if (p >= 1 && !inside) continue
      // Un pixel de marge : le canvas couvre l'image du DOM quel que soit l'arrondi.
      const vw = Math.ceil(r.width * dpr) + 2
      const vh = Math.ceil(r.height * dpr) + 2
      const vx = Math.floor(x) - 1
      const vy = Math.floor(canvas.height - y - r.height * dpr) - 1
      gl.viewport(vx, vy, vw, vh)
      gl.scissor(vx, vy, vw, vh)
      gl.bindTexture(gl.TEXTURE_2D, tile.tex)
      gl.uniform2f(loc.size, r.width * dpr, r.height * dpr)
      gl.uniform2f(loc.mouse, mouse.x * dpr - x, mouse.y * dpr - y)
      gl.uniform1f(loc.p, p)
      gl.uniform1f(loc.lens, inside ? lens * (3 - 2 * lens) * lens : 0)
      gl.uniform1f(loc.cell, CELL * dpr)
      gl.uniform1f(loc.radius, RADIUS * dpr)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    if (busy) wake()
    else last = 0
  }

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }

  return {
    setImage(i, img) {
      const tile = tiles[i]
      if (!tile) return
      // En attendant le décodage, la tuile reste au fond : un pixel vide suffit à couvrir l'image du DOM.
      if (!tile.tex) {
        tile.tex = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, tile.tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
      }
      tile.start = Infinity
      const turn = ++tile.turn
      wake()
      // Décodage hors du fil principal : huit images de 1536 px envoyées d'un coup figeaient la page 300 ms.
      createImageBitmap(img)
        .then((bitmap) => {
          if (dead || turn !== tile.turn) return bitmap.close()
          gl.bindTexture(gl.TEXTURE_2D, tile.tex)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap)
          bitmap.close()
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
          tile.start = performance.now() + i * STAGGER_MS
        })
        .catch((error: unknown) => {
          // Sans texture, on rend la main à l'image du DOM plutôt que de laisser un trou.
          console.error('[landing] image du mur non décodée', error)
          tile.start = -Infinity
        })
    },
    pointer(at) {
      over = at !== null
      if (at) mouse = at
      wake()
    },
    destroy() {
      dead = true
      cancelAnimationFrame(raf)
      tiles.forEach((tile) => gl.deleteTexture(tile.tex))
      gl.deleteTexture(atlas)
      gl.deleteBuffer(quad)
      gl.deleteProgram(program)
    },
  }
}

