import React from 'react'
import { Link } from 'react-router'
import Icon from '../icons/Icon'

function QuickLink({ href, icon, name }) {
  return (
    <Link to={href} className="border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 px-3 py-1.5 rounded-full text-sm flex items-center gap-3 global-transition">
        {icon && (
            <Icon icon={icon}/>
        )}
        <span>{name}</span>
    </Link>
  )
}

export default QuickLink
