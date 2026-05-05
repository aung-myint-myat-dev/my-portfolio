import { useParams } from 'react-router';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Section from '../components/app/Section';
import { easeInOut, motion } from 'motion/react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { dark, atomDark, dracula } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { BookOpenIcon, ClockIcon } from '@heroicons/react/24/outline';
import Icon from '../components/icons/Icon';
import HeroSection from '../components/app/HeroSection';

const getReadingTime = (content) => {
  if (!content) return "00:00";

  const wordsPerMinutes = 200;
  const text = content.replace(/[#*`>]/g, "");
  const numberOfWords = text.trim().split(/\s+/).length;

  const minutes = numberOfWords / wordsPerMinutes;
  const readTime = Math.ceil(minutes);

  return `${readTime} min to read.`;
}

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [mdContent, setMdContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [readingTime, setReadingTime] = useState("");
  const blogDetailViewRef = useRef(null);

  // const blog = useMemo(() => {
  //   return blogsData.find((item) => item.slug === slug);
  // }, [slug])
  useEffect(() => {
    let isMounted = true;
    if (slug) {
      const fetchBlog = async () => {
        try {
          const res = await fetch('/database/blogs.json');
          if (!res.ok) throw new Error('Network response was not ok');

          const json = await res.json();
          const foundBlog = json.find((item) => item.slug === slug);

          if (isMounted) {
            setBlog(foundBlog || null);
          }
        } catch (error) {
          console.error("Error fetching blog:", error);
        }
      };

      fetchBlog();
    }
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const fetchMarkDown = async () => {
    setLoading(true);

    try {
      const res = await fetch(blog.file);
      if (!res.ok) throw new Error("Fetching Failed.");
      const text = await res.text();
      setMdContent(text);

      setReadingTime(getReadingTime(text));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setLoading(true);
    if (blog) {
      setTimeout(() => {
        fetchMarkDown();
      }, 500);
    }
  }, [blog])

  const scrollToBlogDetailView = () => {
    blogDetailViewRef.current.scrollIntoView({ behavior: 'smooth' });
  }

  if (!blog) return <div>Blog not found!</div>;

  return (
    <>
      {loading ? (
        <Section>
          <span className='animate-pulse'>
            Loading...
          </span>
        </Section>
      ) : (
        <>
          <HeroSection title={blog.name}>
            <motion.p
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: easeInOut }}
              className='text-base md:text-lg max-w-5xl text-center leading-relaxed tracking-normal text-zinc-600 dark:text-zinc-400 font-medium'>
              {blog.des}
            </motion.p>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: easeInOut }}
              className='group py-2 px-5 flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 shadow-md rounded-full  hover:border-zinc-400 dark:hover:border-zinc-600 w-max'>
              <span className='text-lg font-black tracking-tighter'>{readingTime}</span>
              <div className='w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 global-transition' /> {/* Vertical Line divider */}
              <Icon icon={ClockIcon} className='text-xl group-hover:scale-110 transition-transform' />
              <span className='text-xs uppercase font-bold tracking-widest opacity-70'>Reading Time</span>
            </motion.div>

            <button onClick={scrollToBlogDetailView} className='absolute bottom-8 left-[50%] translate-x-[-50%] animate-pulse hover:animate-none flex items-center gap-3'>
              <Icon icon={BookOpenIcon} size="size-12" />
              Read
            </button>

          </HeroSection>

          <article ref={blogDetailViewRef} className="prose max-w-4xl lg:prose-xl dark:prose-invert mx-auto min-h-screen px-4 pt-24 pb-12">
            <ReactMarkdown
              children={mdContent}
              remarkPlugins={[remarkGfm]}
              components={{
                h1: 'h2',
                h2: 'h3',
                // p: 'leading-loose',
                code(props) {
                  const { children, className, node, ...rest } = props
                  const match = /language-(\w+)/.exec(className || '')

                  return match ? (
                    <SyntaxHighlighter
                      {...rest}
                      PreTag="div"
                      children={String(children).replace(/\n$/, '')}
                      language={match[1]}
                      style={dracula}
                    />
                  ) : (
                    <code {...rest} className={className}>
                      {children}
                    </code>
                  )
                }
              }}
            />
          </article>
        </>
      )}
    </>
  );
};

export default BlogDetail;