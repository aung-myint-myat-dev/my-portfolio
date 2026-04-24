// import React, { useEffect, useState } from 'react'
// import Icon from '../components/icons/Icon';
// import { ArrowLeftCircleIcon } from '@heroicons/react/24/outline';
// import { useNavigate, useParams } from 'react-router';

// function ProjectDetail() {
//   const [data, setData] = useState(null); // initial value ကို null ပေးထားတာ ပိုကောင်းပါတယ်
//   const [loading, setLoading] = useState(true);
//   const { slug } = useParams();
//   const navigate = useNavigate(); // navigate ကို ကြေညာပေးပါ

//   useEffect(() => {
//     setLoading(true);
//     fetch('/database/projects.json')
//       .then((res) => res.json())
//       .then((json) => {
//         const project = json.find((item) => item.slug === slug);
//         setData(project);
//       })
//       .catch((err) => console.log('Error:', err))
//       .finally(() => setLoading(false));
//   }, [slug]); // slug ပြောင်းရင် data ပြန်ခေါ်ဖို့ slug ထည့်ပေးပါ

//   if (loading) return <p className="text-center py-20">Loading...</p>;
//   if (!data) return <p className="text-center py-20">Project not found!</p>;

//   return (
//     <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 border-b border-zinc-300 dark:border-zinc-700 py-12 xl:py-16">
//       <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
//         {/* Back Button */}
//         <button
//           onClick={() => navigate(-1)}
//           className="group flex items-center mb-8 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
//         >
//           <Icon icon={ArrowLeftCircleIcon} className='w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform' />
//           Back to projects
//         </button>

//         {/* Hero Image Section */}
//         <div className="w-full h-[300px] md:h-[400px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl">
//           <img
//             src={data.img}
//             alt={data.name}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Content Section */}
//         <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-12">
//           {/* Main Info */}
//           <div className="md:col-span-2 space-y-6">
//             <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
//               {data.name}
//             </h1>
//             <div className="h-1 w-20 bg-zinc-400 dark:bg-zinc-700 rounded-full"></div>
//             <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
//               {data.des}
//             </p>
//           </div>

//           {/* Sidebar Info */}
//           <div className="space-y-8">
//             <div>
//               <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4">
//                 Technologies
//               </h3>
//               <div className="flex flex-wrap gap-2">
//                 {data?.langs?.map((lang) => (
//                   <span
//                     key={lang}
//                     className="px-3 py-1 text-xs font-medium border border-zinc-300 dark:border-zinc-800 rounded-full bg-zinc-50 dark:bg-zinc-900"
//                   >
//                     {lang}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {data?.link && (
//               <div>
//                 <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4">
//                   Live Preview
//                 </h3>
//                 <a
//                   href={data.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block w-full text-center py-3 px-6 bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
//                 >
//                   Visit Website
//                 </a>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProjectDetail

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import Icon from '../components/icons/Icon';
import { ArrowLeftCircleIcon } from '@heroicons/react/24/outline';
import SEO from '../components/app/SEO';

const ProjectDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState();

  useEffect(() => {
    setLoading(true);
    fetch('/database/projects.json')
      .then((res) => res.json())
      .then((json) => {
        const project = json.find((item) => item.slug === slug);
        setProject(project);
      })
      .catch((err) => console.log('Error:', err))
      .finally(() => setLoading(false));
  }, [slug])

  if (!project) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Project Not Found</h1>
          <Link to="/" className="text-zinc-500 underline mt-4 inline-block">Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO title={project?.name}/>
      <div className=" dark:bg-zinc-900/50 text-zinc-900 dark:text-zinc-100 min-h-screen border-b border-zinc-300 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 pb-12 pt-28">

          {/* Back Button */}
          <button onClick={() => history.back()} className="text-sm font-bold text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors flex gap-2 items-center">
            <Icon icon={ArrowLeftCircleIcon} className='size-[28px]'/> Back
          </button>

          {/* Header */}
          <div className="mt-8 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{project.name}</h1>
            <div className="flex flex-wrap gap-2">
              {project.langs.map(lang => (
                <span key={lang} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded text-xs font-mono">
                  {lang.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 mb-12">
            <img src={project.img} alt={project.name} className="w-full h-auto" />
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <h2 className="text-xl font-bold mb-4">Project Overview</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                {project.des}
              </p>

              {project.features && (
                <>
                  <h2 className="text-xl font-bold mt-12 mb-6">Key Features</h2>
                  <ul className="space-y-4">
                    {project.features?.map(feature => (
                      <li key={feature.id} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                        {feature.name}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* Sidebar */}
            {project.actions && (
              <div className="space-y-6">
                <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-xl">
                  <h3 className="font-bold mb-4">Links</h3>
                  {project.actions.map(action => (
                    <Link key={action.name} to={action.link} className={`block w-full text-center py-3 ${action.name === 'github' ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900' : 'border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900'} rounded font-bold mb-3 hover:opacity-90 transition-opacity`}>
                      {action.name.charAt(0).toUpperCase() + action.name.slice(1)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* More Info */}
          <span className='block mt-12 text-center text-zinc-500'>See more in github.</span>
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;