/** Three architectural frames around a shared core, echoing the hero sculpture.
 * The surrounding About copy conveys the same concept to assistive technology.
 */
export function CoreFramework({ labels }: { labels: [string, string, string] }) {
  return <div className="core-framework" aria-hidden="true">
    <svg viewBox="0 0 400 360" fill="none" focusable="false" strokeLinejoin="round">
      <g className="core-guides">
        <path d="M225 32v17l-25 14M44 104h17l20 12M320 326h-27l-27-39" />
      </g>
      <g className="core-frame core-frame-back">
        <path className="core-depth" fillRule="evenodd" d="M192 41 297 102v130l-105-61V41Zm17 32v86l71 41v-86l-71-41Z" />
        <path className="core-face" fillRule="evenodd" d="M180 48 285 109v130l-105-61V48Zm17 32v86l71 41v-86l-71-41Z" />
        <path d="m180 48 12-7m93 68 12-7m-12 137 12-7M197 80l12-7m-12 93 12-7m59-38 12-7" />
      </g>
      <g className="core-frame core-frame-left">
        <path className="core-depth" fillRule="evenodd" d="m82 100 108 62v130L82 230V100Zm17 32v86l74 42v-86l-74-42Z" />
        <path className="core-face" fillRule="evenodd" d="m70 107 108 62v130L70 237V107Zm17 32v86l74 42v-86l-74-42Z" />
        <path d="m70 107 12-7m96 69 12-7m-12 137 12-7m-103-153 12-7m-12 93 12-7m62-37 12-7" />
      </g>
      <g className="shared-core">
        <path className="shared-core-left" d="m194 161-19-11v65l19 11v-65Z" />
        <path className="shared-core-right" d="m194 161 19-11v65l-19 11v-65Z" />
        <path className="shared-core-top" d="m194 139 19 11-19 11-19-11 19-11Z" />
      </g>
      <g className="core-frame core-frame-right">
        <path className="core-depth" fillRule="evenodd" d="m195 196 97-56v118l-97 56V196Zm17 8v82l63-36v-82l-63 36Z" />
        <path className="core-face" fillRule="evenodd" d="m207 203 97-56v118l-97 56V203Zm17 8v82l63-36v-82l-63 36Z" />
        <path d="m207 203-12-7m109-49-12-7m-85 181-12-7m29-103-12-7m75-29-12-7m12 89-12-7" />
      </g>
    </svg>
    <span className="core-label core-label-product">{labels[0]}</span>
    <span className="core-label core-label-design">{labels[1]}</span>
    <span className="core-label core-label-engineering">{labels[2]}</span>
  </div>;
}
