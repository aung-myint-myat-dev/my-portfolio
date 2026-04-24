import React from 'react'
import Section from '../components/app/Section'
import SEO from '../components/app/SEO'
import { GitHubIcon, TelegramIcon, ViberIcon, WhatsappIcon, EnvelopeIcon, YoutubeIcon } from '../components/icons/Index';
import Icon from '../components/icons/Icon';
import { easeInOut, motion } from 'motion/react';

function ContactMe() {

  const socialLinks = [
    { name: "Gmail", icon: EnvelopeIcon, link: "mailto:aungmyintmyat.personal.dev@gmail.com", label: "Email Me" },
    { name: "Telegram", icon: TelegramIcon, link: "https://t.me/amm_dev", label: "Message me" },
    { name: "WhatsApp", icon: WhatsappIcon, link: "https://wa.me/+959767416492", label: "Let's Chat" },
    { name: "Viber", icon: ViberIcon, link: "viber://add?number=+959767416492", label: "Free Call" },
    { name: "YouTube", icon: YoutubeIcon, link: "https://youtube.com/@codewithdocs", label: "Watch" },
    { name: "Github", icon: GitHubIcon, link: "https://github.com/aung-myint-myat-dev", label: "Code" },
  ];

  return (
    <>
      <SEO title="Contact" />
      <Section title="Contact me">
        <div className="relative z-10 text-center space-y-12 max-w-4xl">
          {/* Title Group */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black tracking-wider text-zinc-900 dark:text-zinc-100">
              GET IN TOUCH.
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-lg max-w-md mx-auto leading-relaxed">
              I'm currently looking for new opportunities. My inbox is always open.
            </p>
          </motion.div>

          {/* Social Icons Grid */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 p-4 md:p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 global-transition hover:bg-white dark:hover:bg-zinc-900 hover:shadow-2xl hover:shadow-zinc-200/50 dark:hover:shadow-none hover:-translate-y-2`}
              >
                <Icon
                  icon={social.icon}
                  size={`size-5 md:size-6`}
                  className={`text-zinc-400`}
                />
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest leading-none">
                    {social.name}
                  </p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 transition-all">
                    {social.label}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Status */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Available for hire</span>
          </div>
        </div>
      </Section>
    </>
  )
}

export default ContactMe
