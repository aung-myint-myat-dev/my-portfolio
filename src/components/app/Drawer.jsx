import React, { useEffect, useRef } from 'react'
import { useDrawer } from '../../context/DrawerContext'
import { NavLink } from 'react-router';
import { useTheme } from '../../context/ThemeContext';
import { HomeIcon, MoonIcon, SunIcon, XCircleIcon, FolderIcon, CodeBracketIcon, LinkIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import Icon from '../icons/Icon';
import { GitHubIcon, TelegramIcon, ViberIcon, WhatsappIcon } from '../icons/Index';

function Drawer() {
  const { isOpen, closeDrawer } = useDrawer();
  const { mode, toggleMode } = useTheme();
  const drawerRef = useRef(null);

  const links = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "Projects", path: "/projects", icon: FolderIcon },
    { name: "Skills", path: "/skills", icon: CodeBracketIcon },
    { name: "Blogs", path: "/blogs", icon: BookOpenIcon },
    { name: "Contact me", path: "/contact-me", icon: LinkIcon },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isOpen && drawerRef.current && !drawerRef.current.contains(e.target)) {
        closeDrawer();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, closeDrawer]);

  return (
    <div
      ref={drawerRef}
      className={`fixed top-0 right-0 h-screen z-50 w-[80%] sm:w-[350px] 
      bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl
      border-l border-zinc-200 dark:border-zinc-800
      shadow-[-20px_0_50px_-10px_rgba(0,0,0,0.1)] dark:shadow-none
      transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]
      ${isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'} 
      flex flex-col p-6 rounded-tl-[2.5rem] md:hidden`}
    >
      {/* Theme Toggle Header */}
      <div className='flex items-center justify-between mb-10'>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
          Navigation
        </span>
        <button
          onClick={toggleMode}
          className='group relative size-10 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center transition-all active:scale-90 hover:ring-4 hover:ring-zinc-100 dark:hover:ring-zinc-800'
        >
          {mode === 'light' ? (
            <Icon icon={MoonIcon} className="text-zinc-900 transition-transform group-hover:-rotate-12" />
          ) : (
            <Icon icon={SunIcon} className="text-yellow-400 transition-transform group-hover:rotate-45" />
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className='flex flex-col space-y-2 flex-1'>
        {links.map((link, index) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={closeDrawer}
            style={{ transitionDelay: `${index * 50}ms` }} // Staggered Animation Effect
            className={({ isActive }) => `
          flex items-center gap-4 p-4 rounded-2xl transition-all duration-300
          ${isActive
                ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-lg shadow-zinc-900/20 dark:shadow-none'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
        `}
          >
            {link.icon && <Icon icon={link.icon} className="text-xl" />}
            <span className='text-base font-bold tracking-tight'>{link.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Divider & Socials */}
      <div className='mt-auto pt-8 border-t border-zinc-100 dark:border-zinc-900 space-y-6 global-transition'>
        <div className='flex items-center justify-around'>
          {[
            { icon: GitHubIcon, href: "https://github.com/aung-myint-myat-dev" },
            { icon: ViberIcon, href: "viber://chat?number=+959767416492" },
            { icon: TelegramIcon, href: "https://t.me/amm_dev" }
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              className='p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-all active:scale-75'
            >
              <Icon icon={social.icon} className="text-lg" />
            </a>
          ))}
        </div>

        {/* Footer Attribution */}
        <div className='text-center space-y-1 pb-4'>
          <p className='text-[10px] font-bold uppercase tracking-widest text-zinc-400'>
            Developed by
          </p>
          <p className='text-sm font-[700] text-zinc-900 dark:text-zinc-100 tracking-tighter'>
            Aung Myint Myat
          </p>
        </div>
      </div>
    </div>
  )
}

export default Drawer
