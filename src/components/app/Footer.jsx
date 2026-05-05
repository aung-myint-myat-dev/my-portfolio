import React from 'react'
import { NavLink } from 'react-router';
import Icon from '../icons/Icon';
import { GitHubIcon, TelegramIcon, ViberIcon, WhatsappIcon } from '../icons/Index';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

function Footer() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact me", path: "/contact-me" },
  ];

  return (
    <footer className='border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 global-transition'>
      <div className='max-w-7xl mx-auto px-6 py-12 md:py-20'>

        {/* Main Content Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start text-center md:text-left'>

          {/* 1. Name & Intro Info */}
          <div className='space-y-4'>
            <div className="space-y-1">
              <h2 className='text-2xl font-[800] tracking-wide text-zinc-900 dark:text-zinc-50'>
                Aung Myint Myat
              </h2>
              <p className='text-sm font-medium text-zinc-500 dark:text-zinc-400'>
                Junior Full Stack Web Developer
              </p>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400 max-w-xs mx-auto md:mx-0">
              Building digital experiences with a focus on clean code and documentation-driven development.
            </p>
          </div>

          {/* 2. Quick Links - Horizontal/Grid style on Desktop */}
          <nav className='flex flex-col space-y-4'>
            <h3 className='text-xs font-bold uppercase tracking-[0.2em] text-zinc-400'>Navigation</h3>
            <div className='flex flex-col md:grid md:grid-cols-2 gap-2'>
              {links.map(link => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => `
                text-sm transition-all duration-300 hover:translate-x-1
                ${isActive
                      ? 'text-zinc-950 dark:text-zinc-50 font-bold'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'}
              `}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </nav>

          {/* 3. Social Presence */}
          <div className='space-y-6 md:justify-self-end'>
            <h3 className='text-xs font-bold uppercase tracking-[0.2em] text-zinc-400'>Connect</h3>
            <div className='flex justify-center md:justify-end items-center gap-4'>
              {[
                { icon: GitHubIcon, href: "https://github.com/aung-myint-myat-dev", label: "Github" },
                { icon: EnvelopeIcon, href: "mailto:aungmyintmyat.personal.dev@gmail.com", label: "Telegram" },
                { icon: ViberIcon, href: "viber://chat?number=+959767416492", label: "Viber" },
                { icon: TelegramIcon, href: "https://t.me/amm_dev", label: "Telegram" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  target='_blank'
                  className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 global-transition"
                >
                  <Icon icon={social.icon} className="text-xl" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar (Copyright) */}
        <div className='mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-center global-transition'>
          <p className='text-[10px] md:text-xs font-medium uppercase tracking-widest text-zinc-400'>
            &copy; {new Date().getFullYear()} Aung Myint Myat. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-[10px] text-zinc-400 italic">Built with React</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
