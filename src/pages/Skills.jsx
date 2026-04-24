import React, { useRef } from 'react'
import Section from '../components/app/Section'
import SEO from '../components/app/SEO'
import { ArrowDownCircleIcon, CodeBracketIcon } from '@heroicons/react/24/outline';
import Icon from '../components/icons/Icon';
import HeroSection from '../components/app/HeroSection';
import ReactSVG from '@assets/skill-svg/react-svgrepo-com.svg'
import LaravelSVG from '@assets/skill-svg/laravel-2.svg'
import LivewireSVG from '@assets/skill-svg/laravel-livewire-image.svg'
import JavascriptSVG from '@assets/skill-svg/javascript-svgrepo-com.svg'
import TypeScriptSVG from '@assets/skill-svg/typescript-official-svgrepo-com (1).svg'
import TailwindCssSVG from '@assets/skill-svg/tailwind-svgrepo-com.svg'
import PHPSVG from '@assets/skill-svg/php3-svgrepo-com.svg'
import JavaSVG from '@assets/skill-svg/java-svgrepo-com.svg'
import MySQLSVG from '@assets/skill-svg/mysql-svgrepo-com.svg'
import GitHubSVG from '@assets/skill-svg/github-142-svgrepo-com.svg'
import ViteSVG from '@assets/skill-svg/vite-svgrepo-com.svg'
import PostManSVG from '@assets/skill-svg/postman-icon-svgrepo-com.svg'
import AlpineSVG from '@assets/skill-svg/alpinejs.svg'
import { easeInOut, motion } from 'motion/react';

function Skills() {
  const skillTopRef = useRef(null);

  const scrollToSkillTop = () => {
    skillTopRef.current.scrollIntoView({ behavior: 'smooth' });
  }

  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: "Strong", svg: ReactSVG },
        { name: "JavaScript", level: "Strong", svg: JavascriptSVG },
        { name: "TypeScript", level: "Basic", svg: TypeScriptSVG },
        { name: "Tailwind CSS", level: "Strong", svg: TailwindCssSVG },
        { name: "Livewire", level: "Strong", svg: LivewireSVG },
        { name: "Alpine js", level: "Strong", svg: AlpineSVG },
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Laravel", level: "Strong", svg: LaravelSVG },
        { name: "PHP", level: "Intermediate", svg: PHPSVG },
        { name: "Java", level: "Basic", svg: JavaSVG },
        { name: "MySQL", level: "Intermediate", svg: MySQLSVG },
      ]
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git", level: "Intermediate", svg: GitHubSVG },
        { name: "Vite", level: "Intermediate", svg: ViteSVG },
        { name: "Postman", level: "Strong", svg: PostManSVG },
      ]
    },
  ];

  return (
    <>
      <SEO title="Skills" />
      <HeroSection
        title="Are you looking for these!">
        {/* Subtitle */}
        <motion.p
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeInOut }}
          className='text-base md:text-lg max-w-5xl text-center leading-relaxed tracking-normal text-zinc-600 dark:text-zinc-400 font-medium'>
          To be honest, I only completed middle school, but my passion for programming led me to discover Web Development through HTML and CSS.Over the course of my self-directed learning journey, I have built a solid foundation and gained expertise in the following technical skills.
        </motion.p>

        {/* Status Count */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeInOut }}
          className='group py-2 px-5 flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 shadow-md rounded-full hover:border-zinc-400 dark:hover:border-zinc-600 w-max'>
          <span className='text-lg font-black tracking-tighter'>10 +</span>
          <div className='w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 global-transition' /> {/* Vertical Line divider */}
          <Icon icon={CodeBracketIcon} className='text-xl group-hover:scale-110 transition-transform' />
          <span className='text-xs uppercase font-bold tracking-widest opacity-70'>Skills & Level</span>
        </motion.div>

        {/* Button Scroll Down */}
        <button
          onClick={scrollToSkillTop}
          className='absolute bottom-8 left-[50%] translate-x-[-50%] animate-pulse hover:animate-none'>
          <Icon icon={ArrowDownCircleIcon} size="size-12" />
        </button>
      </HeroSection>


      <Section
        ref={skillTopRef}
        title="My Skill Sets">
        {/* Header Section */}
        <div className="mb-16 text-center md:text-left">
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl text-center">
            I specialize in building full-stack applications using the Laravel ecosystem.
            I love diving into documentation to master core architectures.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid gap-12">
          {skillCategories.map((category) => (
            <div key={category.title} className="space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-2 global-transition">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {category.skills.map((skill) => (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    key={skill.name}
                    className="group p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 global-transition hover:bg-white dark:hover:bg-zinc-900 hover:shadow-xl hover:shadow-zinc-200/50 dark:hover:shadow-none hover:-translate-y-1"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <img src={skill.svg} alt="svg" className="size-10 grayscale group-hover:grayscale-0 global-transition transform group-hover:scale-110" />
                      <div className="text-center">
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{skill.name}</p>
                        <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-tighter">
                          {skill.level}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}

export default Skills
