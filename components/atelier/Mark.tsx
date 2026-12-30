/** Trois tirages superposés, communs à l’atelier et aux Épreuves. */
export default function Mark({ size = 22, ink = 'currentColor' }: { size?: number; ink?: string }) {
  return (
    <svg viewBox="0 0 34 32" width={size} height={size} aria-hidden className="shrink-0">
      <path
        d="M2 21.5 17 10l15 11.5-15 9zM4 16.4 17 5.9l13 10.5M6 11l11-9 11 9"
        fill="none"
        stroke={ink}
        strokeWidth={2}
      />
    </svg>
  )
}
