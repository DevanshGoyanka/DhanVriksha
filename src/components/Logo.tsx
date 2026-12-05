import { Link } from 'react-router'
import TreeMark from './TreeMark'

export default function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link to="/" className={`logo logo--${tone}`} aria-label="DhanVriksha Financial Services, home">
      <TreeMark className="logo__mark" title="" />
      <span className="logo__text">
        <span className="logo__name">DhanVriksha</span>
        <span className="logo__sub">Financial Services</span>
      </span>
    </Link>
  )
}
