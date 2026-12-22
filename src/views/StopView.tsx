import { Link } from 'react-router-dom'
import { STOP_COPY } from '../content/copy'

export function StopView() {
  return (
    <section className="page page-stop">
      <p className="kicker">La salud va primero</p>
      <h1>{STOP_COPY.title}</h1>
      <p>{STOP_COPY.rest}</p>
      <p>{STOP_COPY.consult}</p>
      <p>{STOP_COPY.specialist}</p>
      <p>{STOP_COPY.noDiagnosis}</p>
      <p>
        <Link to="/hoy">Volver al plan de hoy</Link>
      </p>
    </section>
  )
}
