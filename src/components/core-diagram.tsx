/** Three planar modules share a mint core, echoing the hero's joined frames. */
export function CoreDiagram({ labels }: { labels: string[] }) {
  return <svg className="discipline-diagram" viewBox="0 0 350 328" fill="none" aria-hidden="true">
    <path className="diagram-module module-back" fillRule="evenodd"
      d="M114 20h128l16 16v138H114V20Zm24 24v106h96V47l-3-3h-93Z" />
    <path className="diagram-module module-left" fillRule="evenodd"
      d="M26 130h128l16 16v138H26V130Zm24 24v106h96V157l-3-3H50Z" />
    <path className="diagram-module module-right" fillRule="evenodd"
      d="M180 112h128l16 16v156H180V112Zm24 24v124h96V139l-3-3h-93Z" />
    <path className="diagram-core" d="M154 126h23l10 10v80h-33v-90Z" />
    <g className="diagram-labels" textAnchor="middle">
      <text x="187" y="92">{labels[0]}</text>
      <text x="98" y="211">{labels[1]}</text>
      <text x="252" y="211">{labels[2]}</text>
    </g>
  </svg>;
}
