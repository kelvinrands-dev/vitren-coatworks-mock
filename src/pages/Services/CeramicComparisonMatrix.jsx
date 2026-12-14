import { CERAMIC_COMPARISON_ROWS } from '../../data/services'

export default function CeramicComparisonMatrix() {
  return (
    <section
      id="why-ceramic"
      aria-labelledby="why-ceramic-heading"
      className="scroll-mt-20 border-t border-white/10 bg-graphite text-ink-light"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-10 xl:py-12">
        <header className="max-w-[700px]">
          <h2
            id="why-ceramic-heading"
            className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-light lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
          >
            Why 9H Ceramic Outlasts Wax.
          </h2>
          <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
            Carnauba melts off in 115°F Arizona parking lots. SiO2 bonds
            chemically to clear coat for multi-year UV and wash resistance.
          </p>
        </header>

        {/* Desktop & Tablet Comparison Table (md+) */}
        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-white/10 bg-graphite-deep md:block lg:mt-10">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th
                  scope="col"
                  className="w-[24%] px-6 py-5 font-mono text-[11px] font-medium tracking-[0.08em] text-titanium uppercase"
                >
                  Performance Metric
                </th>
                <th
                  scope="col"
                  className="w-[24%] px-6 py-5 font-display text-base font-semibold text-ink-light-muted"
                >
                  Unprotected Clear Coat
                </th>
                <th
                  scope="col"
                  className="w-[24%] px-6 py-5 font-display text-base font-semibold text-ink-light-muted"
                >
                  Traditional Carnauba Wax
                </th>
                <th
                  scope="col"
                  className="w-[28%] border-l border-white/10 bg-graphite-surface px-6 py-5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-racing-signal"
                    />
                    <span className="font-display text-base font-bold text-ink-light">
                      Vitren 9H Ceramic
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {CERAMIC_COMPARISON_ROWS.map((row) => (
                <tr key={row.id}>
                  <th
                    scope="row"
                    className="px-6 py-5 font-mono text-xs font-medium tracking-[0.04em] text-ink-light uppercase"
                  >
                    {row.metric}
                  </th>
                  <td className="px-6 py-5 text-sm leading-relaxed text-ink-light-muted">
                    {row.unprotected}
                  </td>
                  <td className="px-6 py-5 text-sm leading-relaxed text-ink-light-muted">
                    {row.wax}
                  </td>
                  <td className="border-l border-white/10 bg-graphite-surface px-6 py-5 text-sm leading-relaxed font-semibold text-ink-light">
                    {row.ceramic}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Metric Cards (< md) */}
        <div className="mt-7 grid gap-4 md:hidden">
          {CERAMIC_COMPARISON_ROWS.map((row) => (
            <article
              key={row.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-graphite-deep"
            >
              <div className="border-b border-white/10 bg-graphite-surface px-4 py-3">
                <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-light uppercase">
                  {row.metric}
                </h3>
              </div>
              <dl className="divide-y divide-white/10">
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="text-xs text-ink-light-muted">Clear Coat</dt>
                  <dd className="text-right text-xs font-medium text-ink-light-muted">
                    {row.unprotected}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="text-xs text-ink-light-muted">Carnauba Wax</dt>
                  <dd className="text-right text-xs font-medium text-ink-light-muted">
                    {row.wax}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 bg-graphite-surface/60 px-4 py-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink-light">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                    />
                    Vitren 9H
                  </dt>
                  <dd className="text-right text-xs font-semibold text-ink-light">
                    {row.ceramic}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
