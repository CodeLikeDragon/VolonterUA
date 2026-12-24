import { Link, useLocation } from 'react-router-dom'

interface Props {
  to: string      // куди веде
  label: string   // що написано
}

function NavItem({ to, label }: Props) {
  const { pathname } = useLocation()

  if (pathname === to) return null

  return <Link to={to} className="text-sm hover:underline">{label}</Link>
}

export default NavItem
