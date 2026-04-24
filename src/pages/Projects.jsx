import React, { useEffect, useRef, useState } from 'react'
import Section from '../components/app/Section'
import Icon from '../components/icons/Icon'
import { FolderIcon } from '@heroicons/react/24/outline'
import { ArrowDownCircleIcon } from '@heroicons/react/24/outline'
import ProjectCard from '../components/ui/ProjectCard'
import SEO from '../components/app/SEO'
import HeroSection from '../components/app/HeroSection'
import { easeInOut, motion } from 'motion/react'

function Projects() {
  const [projects, setProjects] = useState();
  const [loading, setLoading] = useState(false);
  const projectsTopRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    fetch('/database/projects.json')
      .then((res) => res.json())
      .then((json) => setProjects(json))
      .catch((err) => console.log('Error fetching data', err))
      .finally(() => setLoading(false));
  }, [])

  const scrollToProjectsTop = () => {
    projectsTopRef.current.scrollIntoView({ behavior: 'smooth' });
  }


  return (
    <>
      <SEO title="Projects" />
      <HeroSection title="Tiny Sparks, Great Fires.">
        {/* Sub title */}
        <motion.p
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeInOut }}
          className='text-base md:text-lg max-w-4xl text-center leading-relaxed tracking-normal text-zinc-600 dark:text-zinc-400 font-medium'>
          While I don't have professional industry experience yet, these are some
          <span className="text-zinc-900 dark:text-zinc-100 font-bold"> comprehensive demo projects </span>
          I’ve built from scratch to showcase my skills.
        </motion.p>

        {/* Status Count */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeInOut }}
          className='group py-2 px-5 flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 shadow-md rounded-full  hover:border-zinc-400 dark:hover:border-zinc-600 w-max'>
          <span className='text-lg font-black tracking-tighter'>3 +</span>
          <div className='w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 global-transition' /> {/* Vertical Line divider */}
          <Icon icon={FolderIcon} className='text-xl group-hover:scale-110 transition-transform' />
          <span className='text-xs uppercase font-bold tracking-widest opacity-70'>Projects Built</span>
        </motion.div>

        {/* Button Scroll Down */}
        <button onClick={scrollToProjectsTop} className='absolute bottom-8 left-[50%] translate-x-[-50%] animate-pulse hover:animate-none'>
          <Icon icon={ArrowDownCircleIcon} size="size-12" />
        </button>
      </HeroSection>

      <Section ref={projectsTopRef} title="Projects">
        {loading ? (
          <span>Loading...</span>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:p-8'>
            {projects?.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Section>
    </>
  )
}

export default Projects
