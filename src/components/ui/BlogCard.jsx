import { ArrowRightCircleIcon } from '@heroicons/react/24/outline'
import { motion } from 'motion/react'
import React from 'react'
import { Link } from 'react-router'
import Icon from '../icons/Icon'
Icon

function BlogCard({blog}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.3 }} className='group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden global-transition hover:shadow-2xl hover:shadow-zinc-200/50 dark:hover:shadow-none hover:-translate-y-1'>

            {/* Image Container */}
            <div className='relative aspect-video overflow-hidden'>
                <img
                    src={blog.img}
                    alt='alt'
                    className='w-full h-full object-contain transition-transform duration-700 group-hover:scale-110'
                />
                {/* Overlay effect on hover */}
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-200" />
            </div>

            {/* Content Area */}
            <div className='p-5 md:p-6 flex flex-col'>
                <div className="mb-4">
                    <h2 className='text-xl font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors duration-300'>
                        {blog.name}
                    </h2>
                    <div className="h-1 w-12 bg-zinc-900 dark:bg-zinc-100 mt-2 rounded-full transform origin-left transition-all duration-300 group-hover:w-20" />
                </div>

                <p className='text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-8 line-clamp-3'>
                    {blog.des}
                </p>

                <div className='mt-auto'>
                    <Link
                        to={`/blogs/${blog.slug}`}
                        className='inline-flex items-center gap-2 py-2.5 px-5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-bold global-transition hover:gap-4 hover:ring-4 hover:ring-zinc-200 dark:hover:ring-zinc-800'
                    >
                        View Details
                        <Icon icon={ArrowRightCircleIcon} className='text-lg' />
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}

export default BlogCard
