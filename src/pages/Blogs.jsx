import React, { lazy, useEffect, useRef, useState } from 'react'
import Section from '../components/app/Section'
import HeroSection from '../components/app/HeroSection'
import { easeInOut, motion } from 'motion/react'
import Icon from '../components/icons/Icon'
import { ArrowDownCircleIcon, BookOpenIcon } from '@heroicons/react/24/outline'
const BlogCard = lazy(() => import('../components/ui/BlogCard'));

function Blogs() {
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState();
  const blogsTopRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    fetch('/database/blogs.json')
      .then((res) => res.json([]))
      .then((json) => setBlogs(json))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false))
  }, [])

  const scrollToProjectsTop = () => {
    blogsTopRef.current.scrollIntoView({ behavior: 'smooth' });
  }

  if(blogs?.length === 0) {
    return <Section><span className='text-xl animate-pulse'>No stories here yet, but I'm working on it!</span></Section>
  }

  return (
    <>
      <HeroSection title="Welcome to my blogs.">
        <motion.p
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeInOut }}
          className='text-base md:text-lg max-w-5xl text-center leading-relaxed tracking-normal text-zinc-600 dark:text-zinc-400 font-medium'>
          In this section, I share the insights and knowledge I've gained through my learning journey. I hope you find them helpful. If you are a senior developer and notice any mistakes, please feel free to reach out via the 'Contact Me' section. I truly value your feedback and guidance.
        </motion.p>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeInOut }}
          className='group py-2 px-5 flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 shadow-md rounded-full hover:border-zinc-400 dark:hover:border-zinc-600 w-max'>
          <span className='text-lg font-black tracking-tighter'>10 +</span>
          <div className='w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 global-transition' /> {/* Vertical Line divider */}
          <Icon icon={BookOpenIcon} className='text-xl group-hover:scale-110 transition-transform' />
          <span className='text-xs uppercase font-bold tracking-widest opacity-70'>Blogs</span>
        </motion.div>

        <button onClick={scrollToProjectsTop} className='absolute bottom-8 left-[50%] translate-x-[-50%] animate-pulse hover:animate-none'>
          <Icon icon={ArrowDownCircleIcon} size="size-12" />
        </button>
      </HeroSection>

      <Section ref={blogsTopRef} title="Blogs">
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:p-8'>
          {blogs?.map(blog => (
            <BlogCard key={blog.id} blog={blog}></BlogCard>
          ))}
        </div>
      </Section>
    </>
  )
}

export default Blogs
