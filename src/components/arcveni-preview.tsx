import type { Dictionary, Locale } from "@/content/types";
import { AreaIcon } from "./icons";

export function ArcveniPreview({ content: c, locale }: { content: Dictionary["mockup"]; locale: Locale }) {
  const number = (value: number) => new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-GB", { style: "currency", currency: "TRY", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(value);
  return <div className="arcveni-app" role="img" aria-label={c.label}>
    <div className="app-sidebar" aria-hidden="true">
      <div className="arcveni-brand"><span className="arcveni-symbol">a</span>arcveni</div>
      <div className="workspace-selector"><span className="workspace-avatar">M</span><span>{c.workspace}</span><span>⌄</span></div>
      <div className="app-nav">{c.nav.map((item, i) => <div className={i === 0 ? "selected" : ""} key={item}><AreaIcon kind={(["grid", "sales", "products", "box", "people"] as const)[i]}/>{item}</div>)}</div>
      <div className="app-settings"><AreaIcon kind="settings"/>{c.settings}</div>
      <div className="sample-label">{c.sample}</div>
    </div>
    <div className="app-main" aria-hidden="true">
      <div className="app-topline"><span>{c.overview}</span><span className="app-avatar">M</span></div>
      <div className="app-heading"><div><h4>{c.overview}</h4><p>{c.greeting}</p></div><span className="app-date">{c.date}</span></div>
      <div className="app-metrics">{[{ label: c.sales, value: 84250 }, { label: c.expenses, value: 28640 }, { label: c.cash, value: 55610 }].map((metric, i) => <div className="app-metric" key={metric.label}><span>{metric.label}</span><strong>{number(metric.value)}</strong><div className={`metric-spark spark-${i}`}><svg viewBox="0 0 100 24" fill="none"><path d={i === 1 ? "M0 19 14 14 28 16 40 8 52 12 66 8 80 11 100 4" : "M0 21 15 18 25 20 40 12 53 14 65 6 80 9 100 2"} stroke="currentColor" strokeWidth="2"/></svg></div></div>)}</div>
      <div className="app-chart"><div className="chart-heading"><strong>{c.chart}</strong><span><i/>{c.totalSales}</span></div><div className="chart-plot"><div className="chart-labels">{c.ticks.map(tick => <span key={tick}>{tick}</span>)}</div><div className="bars">{[39, 52, 45, 67, 59, 85].map((height, i) => <div className="bar-column" key={c.months[i]}><div className="bar-pair"><i style={{ height: `${height}%` }}/><i style={{ height: `${height * 0.58}%` }}/></div><span>{c.months[i]}</span></div>)}</div></div></div>
      <div className="app-inventory"><strong><AreaIcon kind="box" />{c.inventory}</strong><span>{c.stockStatus}</span></div>
      <div className="app-table"><strong>{c.transactions}</strong><div className="table-heading">{c.columns.map(item => <span key={item}>{item}</span>)}</div>{c.rows.map((row, i) => <div className="transaction" key={row.name}><span><span className={`transaction-icon transaction-${i}`}>{i === 1 ? "↗" : "↙"}</span><span><b>{row.name}</b><small>{row.type}</small></span></span><span>{number(row.amount)}</span><span className={`transaction-status status-${i}`}>{row.status}</span></div>)}</div>
    </div>
  </div>;
}
