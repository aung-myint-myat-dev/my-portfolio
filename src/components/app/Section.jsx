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
        transition-all duration-500
        pt-28 pb-16
      `}
    >
      {title && (
        <div className="text-center group">
          <h2 className='text-3xl md:text-4xl font-bold tracking-wide text-zinc-900 dark:text-zinc-100 uppercase'>
            {title}
          </h2>
          <div className="mt-4 h-1.5 w-12 group-hover:w-16 transition-all duration-300 bg-zinc-900 dark:bg-zinc-100 mx-auto rounded-full" />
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