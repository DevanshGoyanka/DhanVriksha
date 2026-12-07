import { Link } from 'react-router'
import treeLogo from '../assets/tree-logo.png'

export default function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link to="/" className={`logo logo--${tone}`} aria-label="DhanVriksha Financial Services LLP, home">
      <img className="logo__mark" src={treeLogo} alt="" width={126} height={114} />
      <span className="logo__text">
        <span className="logo__name">DhanVriksha</span>
        <span className="logo__sub">Financial Services LLP</span>
      </span>
    </Link>
  )
}
