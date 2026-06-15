import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonLinkProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
}

export default function ButtonLink({ to, children, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link to={to} className={`button button--${variant}`}>
      {children}
    </Link>
  )
}
