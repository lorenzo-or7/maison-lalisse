const N = 14

/** Prato de porcelana visto de cima, com a borda recortada em azul que aparece na louça da casa. */
export function Prato() {
  const ponto = (t: number, r: number) => `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`
  const borda = Array.from(
    { length: N },
    (_, i) => `${i ? '' : `M${ponto(0, 214)}`}A52 52 0 0 1 ${ponto(((i + 1) / N) * Math.PI * 2, 214)}`,
  ).join('')
  return (
    <svg className="prato" viewBox="-260 -260 520 520" aria-hidden="true">
      <circle r="256" fill="#FBF8F1" />
      <circle r="254.5" fill="none" stroke="#BA9B65" strokeWidth="2" />
      <circle r="247" fill="none" stroke="#2C4A8A" strokeWidth="1.8" strokeDasharray=".1 7" strokeLinecap="round" />
      <path d={`${borda}Z`} fill="#27427F" />
      <circle r="158" fill="none" stroke="#FBF8F1" strokeWidth="1.2" />
      <circle r="152" fill="#FBF8F1" />
      <circle r="146" fill="none" stroke="#BA9B65" strokeWidth="1" />
      {Array.from({ length: N }, (_, i) => (
        <g key={i} transform={`rotate(${((i + 0.5) / N) * 360}) translate(192 0)`} fill="none" stroke="#FBF8F1" strokeWidth="1.4" strokeLinecap="round">
          <ellipse rx="11" ry="5" fill="#FBF8F1" stroke="none" />
          <path d="M-3 12Q12 17 18 8M-3 -12Q12 -17 18 -8" />
        </g>
      ))}
    </svg>
  )
}
