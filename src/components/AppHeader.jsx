import { Link } from 'react-router-dom'
import { navs } from '../data/portfolio'

export default function AppHeader() {
  return (
    <header>
      <Link to="/" className="brand">
        作品集
      </Link>
      <ul className="menu">
        {navs.map((n) => (
          <li key={n.href}>
            <a href={n.href} className="nav-link">
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
