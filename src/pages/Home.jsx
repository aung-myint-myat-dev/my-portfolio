import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { GitHubIcon } from '../components/icons/Index'
import { ArrowRightCircleIcon, CheckBadgeIcon, FolderIcon } from '@heroicons/react/24/outline'
import Section from '../components/app/Section'
import QuickLink from '../components/ui/QuickLink'
import ProjectCard from '../components/ui/ProjectCard'
import { Helmet } from 'react-helmet-async'
import SEO from '../components/app/SEO'
import { ScaleIcon } from '@heroicons/react/24/solid'
import ReactSVG from '@assets/skill-svg/react-svgrepo-com.svg'
import LaravelSVG from '@assets/skill-svg/laravel-2.svg'
import LivewireSVG from '@assets/skill-svg/laravel-livewire-image.svg'
import JavascriptSVG from '@assets/skill-svg/javascript-svgrepo-com.svg'
import PHPSVG from '@assets/skill-svg/php3-svgrepo-com.svg'
import { easeInOut, motion } from 'motion/react'

function Home() {
  const [projects, setProjects] = useState();

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await fetch('/database/projects.json');
      if (!res.ok) throw new Error("Error occur fetch data");

      const data = await res.json();
      const overviews = data.filter((item) => item.overview === true);

      setProjects(overviews);
    }

    fetchProjects();
  }, []);

  const skills = [
    { name: "Laravel", svg: LaravelSVG },
    { name: "Livewire", svg: LivewireSVG },
    { name: "React", svg: ReactSVG },
    { name: "Javascript", svg: JavascriptSVG },
  ];

  return (
    <>
      <SEO title="Home" />
      <section className={`px-4 md:px-8 lg:px-12 relative flex flex-col items-center justify-center min-h-screen py-20 shadow-sm dark:shadow-zinc-700/50`}>
        <div className='text-center space-y-6'>
          {/* Intro Label */}
          <motion.span initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: easeInOut }} className="inline-block py-1 px-3 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            Available for Work
          </motion.span>

          {/* Name Header */}
          <motion.h1 initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: easeInOut }} className='tracking-tighter leading-[1.1] font-medium flex flex-col gap-3'>
            <span className='text-4xl'>Hello! I'm</span>
            <span className="font-bold dark:from-white dark:to-zinc-500 text-4xl md:text-6xl lg:text-6xl">
              Aung Myint Myat
            </span>
          </motion.h1>

          {/* Role Tag */}
          <motion.h3 initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: easeInOut }} className='text-lg md:text-2xl font-semibold text-zinc-600 dark:text-zinc-400 font-mono'>
            &lt;Jr. Full Stack Web Dev /&gt;
          </motion.h3>

          {/* Bio - Emotional Hook */}
          <motion.p initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: easeInOut }} className='mx-auto leading-relaxed tracking-tight text-base md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl'>
            A Junior Developer who actually enjoys
            <span className="text-zinc-900 global-transition dark:text-zinc-100 font-medium italic"> "diving into official docs" </span>
            to figure out how things work under the hood.
            I build tools that are as clean as they are functional.
          </motion.p>

          {/* Quick Links Group */}
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: easeInOut }} className='flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-10'>
            <QuickLink href="/projects" name="Projects" icon={FolderIcon} />
            <QuickLink href="/contact-me" name="Hire me" icon={CheckBadgeIcon} />
            <QuickLink href="https://github.com/aung-myint-myat-dev" name="GitHub" icon={GitHubIcon} />
          </motion.div>
        </div>

        <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: easeInOut }} className='absolute bottom-3 lg:bottom-6 md:bottom-12 left-0 flex justify-evenly w-full md:justify-start gap-3 p-4 md:p-8 lg:p--12 items-center'>
          <img src={PHPSVG} className='size-6' />
          <img src={LaravelSVG} className='size-6' />
          <img src={JavascriptSVG} className='size-6' />
          <img src={ReactSVG} className='size-7 animate-spin' />
        </motion.div>
      </section>

      {/* Preview Projects Section */}
      <Section title={"Projects"}>
        <div className='sm:max-w-lg md:max-w-4xl flex-1 grid md:grid-cols-2 content-center gap-8 sm:p-8 mb-4 overflow-hidden'>
          {projects ? projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          )) : (
            <span>No Projects</span>
          )}
        </div>
        <Link to="/projects" className="text-zinc-500 underline mt-4 inline-block">See more projects</Link>
      </Section>

      <Section title={"Skills"} className="flex-col gap-6 xl:gap-16">
        <div className='w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-8 sm:p-8 mb-4'>
          {skills.map((skill) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ ease: easeInOut }}
              key={skill.name}
              className='group relative flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/50  hover:border-zinc-300 dark:hover:border-zinc-600 hover:-translate-y-2 hover:shadow-xl hover:shadow-zinc-200/50 dark:hover:shadow-none cursor-default transition-transform duration-500'
            >
              {/* Glow Effect on Hover (Optional) */}
              <div className="absolute inset-0 rounded-2xl bg-zinc-100 dark:bg-zinc-800 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

              {/* SVG Icon Container */}
              <div className='relative z-10 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110'>
                <img
                  src={skill.svg}
                  alt={skill.name}
                  className='max-w-full max-h-full object-contain'
                />
              </div>

              {/* Skill Name */}
              <span className='relative z-10 text-xs md:text-sm font-bold tracking-tight text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors duration-300'>
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
        <Link to="/skills" className="text-zinc-500 underline mt-4 inline-block">See more skills</Link>
      </Section>
    </>
  )
}

export default Home
