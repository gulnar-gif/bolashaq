export default function CareerIcon({ id, size = 44 }) {
  return <img className="career-icon" src={'/bolashaq/career-' + id + '.svg'} width={size} height={size} alt=""/>
}
