import React from 'react'
import { Link, NavLink } from 'react-router'
import { useTheme } from '../../context/ThemeContext';
import { useDrawer } from '../../context/DrawerContext';
import Icon from '../icons/Icon';
import { Bars3Icon, MoonIcon, SunIcon } from '@heroicons/react/24/outline';

function Header() {
  const { mode, toggleMode } = useTheme();
  const { toggleDrawer } = useDrawer();

  const links = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Contact me", path: "/contact-me" },
    { name: "Blogs", path: "/blogs" },
  ];

  return (
    <header className='fixed top-0 left-0 z-50 w-full flex items-center justify-between h-16 px-4 md:px-8 lg:px-12 bg-zinc-50 dark:bg-zinc-950 global-transition'>
      <Link to="/" className='text-xl sm:text-2xl lg:text-3xl font-[600]'>port.me</Link>

      <nav className='md:flex items-center gap-8 hidden'>
        {links.map(link => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => `
            relative px-3 py-2 text-sm tracking-wide transition-all duration-300 ease-in-out
            ${isActive
                ? 'text-zinc-950 dark:text-zinc-50 font-bold'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'}
            `}
          >
            {({ isActive }) => (
              <>
                <span className="relative z-10">{link.name}</span>

                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-zinc-950 dark:bg-zinc-50 rounded-full transition-all duration-300" />
                )}
                <span className="absolute inset-0 rounded-md bg-zinc-100 dark:bg-zinc-800/50 scale-75 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 z-0" />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
          onClick={toggleMode}
          className='group hidden relative size-10 rounded-full bg-zinc-100 dark:bg-zinc-900 md:flex items-center justify-center global-transition active:scale-90 hover:ring-4 hover:ring-zinc-100 dark:hover:ring-zinc-800'
        >
          {mode === 'light' ? (
            <Icon icon={MoonIcon} className="text-zinc-900 transition-transform group-hover:-rotate-12" />
          ) : (
            <Icon icon={SunIcon} className="text-yellow-400 transition-transform group-hover:rotate-45" />
          )}
        </button>

      <button onClick={toggleDrawer} className='md:hidden active:scale-75 transition-transform duration-100 ease-in'>
        <Icon icon={Bars3Icon} />
      </button>
    </header>
  )
}

export default Header
