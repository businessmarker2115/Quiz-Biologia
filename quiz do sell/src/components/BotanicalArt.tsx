type Point = readonly [number, number]
const indices = (length: number) => Array.from({ length }, (_, i) => i)
const round = (n: number) => n.toFixed(1)
const pair = ([x, y]: Point) => `${round(x)} ${round(y)}`
const mix = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const cubic = (points: readonly [Point, Point, Point, Point], t: number) => {
  const [a, b, c, d] = points
  return mix(mix(mix(a, b, t), mix(b, c, t), t), mix(mix(b, c, t), mix(c, d, t), t), t)
}

function Pinna({ root, tip, width, bend, seed }: { root: Point; tip: Point; width: number; bend: number; seed: number }) {
  const dx = tip[0] - root[0], dy = tip[1] - root[1]
  const length = Math.hypot(dx, dy)
  const nx = -dy / length, ny = dx / length
  const curve = (t: number, edge = 0): Point => {
    const shift = Math.sin(Math.PI * t) * bend + edge
    return [root[0] + dx * t + nx * shift, root[1] + dy * t + ny * shift]
  }
  const edge = (t: number, side: number) => curve(t, side * width * Math.pow(Math.sin(Math.PI * t), .83) * (1.3 - .7 * t) * (.78 + .22 * Math.cos(t * Math.PI * 16 + side)))
  const steps = indices(30)
  const outline = [root, ...steps.map(i => edge((i + 1) / 31, 1)), tip, ...steps.map(i => edge((30 - i) / 31, -1))]
  return <g>
    <path d={`M${outline.map(pair).join('L')}Z`} fill="currentColor" fillOpacity={.17 + (seed % 5) * .055} stroke="currentColor" strokeWidth=".65"/>
    <path d={`M${pair(root)}Q${pair(curve(.5, bend))} ${pair(tip)}`} fill="none" stroke="currentColor" strokeWidth=".6"/>
    {indices(length > 45 ? 10 : 6).map((i, _, all) => {
      const t = .14 + i * (.71 / all.length)
      return <path key={i} d={`M${pair(edge(t + .117, 1))}L${pair(curve(t))}L${pair(edge(t + .085, -1))}`} fill="none" stroke="currentColor" strokeOpacity=".68" strokeWidth=".45"/>
    })}
  </g>
}

function Frond({ points, count, spread, color }: { points: readonly [Point, Point, Point, Point]; count: number; spread: number; color: string }) {
  const [a, b, c, d] = points
  return <g style={{ color }}>
    <path d={`M${pair(a)}C${pair(b)} ${pair(c)} ${pair(d)}`} fill="none" stroke="currentColor" strokeWidth="1.75"/>
    {indices(count).flatMap(i => [-1, 1].map(side => {
      const t = .20 + (i + (side === 1 ? .30 : 0)) / count * .77
      const root = cubic(points, t)
      const next = cubic(points, t + .015)
      const dx = next[0] - root[0], dy = next[1] - root[1], dist = Math.hypot(dx, dy)
      const shape = Math.pow(1 - t, .82) * Math.min(1, .62 + i * .18)
      const len = spread * shape * (1 + .11 * Math.sin(i * 2 + side))
      const sweep = len * (.24 + .32 * t)
      const tip: Point = [root[0] + (-dy * side * len + dx * sweep) / dist, root[1] + (dx * side * len + dy * sweep) / dist]
      return <Pinna key={`${i}-${side}`} root={root} tip={tip} width={len * .142} bend={side * len * .18} seed={i + side + 2}/>
    }))}
  </g>
}

export default function BotanicalArt({ className }: { className: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 540 430" fill="none">
    <g stroke="#c3d4a0" opacity=".32" strokeWidth=".75">
      <circle cx="282" cy="209" r="171" strokeDasharray="2 5"/>
      <circle cx="282" cy="209" r="154"/>
      <path d="M276 38h12m-6-6v12M111 203v12m-6-6h12m336-6v12m-6-6h12M276 380h12m-6-6v12"/>
    </g>
    <Frond points={[[257, 381], [310, 298], [396, 198], [491, 190]]} count={12} spread={77} color="#91ad75"/>
    <Frond points={[[255, 382], [222, 314], [171, 251], [96, 236]]} count={11} spread={67} color="#9cb581"/>
    <Frond points={[[255, 381], [258, 243], [172, 93], [118, 77]]} count={13} spread={90} color="#8ba675"/>
    <Frond points={[[255, 382], [218, 285], [253, 115], [351, 35]]} count={17} spread={115} color="#d5e7a5"/>
    <g stroke="#c1d889" strokeWidth=".9" strokeLinecap="round">
      {indices(41).map(i => {
        const x = 168 + i * 4.65
        const y = 386 + 6 * Math.sin(i * .2) + 2 * Math.sin(i * 1.9)
        const length = 8 + 15 * Math.pow(Math.sin(i * 3.45), 2)
        return <path key={i} opacity={.4 + (i % 5) * .09} d={`M${x} ${y}q-3 -7 ${Math.sin(i) * 6} -${length}m${-Math.sin(i) * 6} ${length - 4}q-10 -2 -9 -8m9 5q7 -5 8 -11m-8 16q7 -2 9 -5`}/>
      })}
      {[181, 201, 329, 346].map((x, i) => <g key={x}>
        <path d={`M${x} 382q-8 -24 ${i % 2 ? 2 : -3} -${38 + i * 3}`}/>
        <path d={`M${x + (i % 2 ? 2 : -3)} ${344 - i * 3}q-6 -2 -3 -7q2 -4 9 -1q-1 6 -6 8Z`} fill="#a5bc74"/>
      </g>)}
    </g>
  </svg>
}
