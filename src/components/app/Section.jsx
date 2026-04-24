import { easeIn, easeInOut, easeOut, motion } from "motion/react";

const Section = ({ title, children, className, ref }) => {
  return (
    <section
      ref={ref}
      className={`
        ${className} 
        relative flex flex-col items-center justify-center 
        min-h-screen w-full gap-12
        px-4 md:px-8 lg:px-12
        border-b border-zinc-200 dark:border-zinc-800 
        global-transition
        pt-28 pb-16
      `}
    >
      {title && (
        <div className="text-center group">
          <motion.h2
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className='text-3xl md:text-4xl font-bold tracking-wide text-zinc-900 dark:text-zinc-100 uppercase'>
            {title}
          </motion.h2>
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className="mt-4 h-1.5 w-12 bg-zinc-900 dark:bg-zinc-100 mx-auto rounded-full" />
        </div>
      )}

      {/* Content Wrapper */}
      <div className="w-full flex flex-col items-center justify-center flex-1">
        {children}
      </div>
    </section>
  );
};

export default Section