import { HELP_COPY } from '../content/copy'

export function HelpView() {
  return (
    <section className="page">
      <p className="kicker">Límites claros</p>
      <h1>{HELP_COPY.title}</h1>
      <div className="stack">
        <p>{HELP_COPY.companion}</p>
        <p>{HELP_COPY.limits}</p>
        <p>{HELP_COPY.pitch}</p>
        <p>{HELP_COPY.honest}</p>
        <p>{HELP_COPY.classNotice}</p>
        <p>{HELP_COPY.laterTopics}</p>
        <p>{HELP_COPY.support}</p>
        <p>{HELP_COPY.karafun}</p>
        <p>{HELP_COPY.localData}</p>
      </div>
    </section>
  )
}
