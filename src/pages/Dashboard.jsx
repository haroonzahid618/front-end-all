
import {
  FilePenLineIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  UploadIcon
} from 'lucide-react'

import React from 'react'

const Dashboard = () => {

  const colors = [
    "from-blue-200 to-blue-300",
    "from-purple-200 to-purple-300",
    "from-green-200 to-green-300",
    "from-pink-200 to-pink-300",
    "from-orange-200 to-orange-300"
  ];

  const allResume = [
    { _id: '1', title: 'My Resume', updatedAt: '2026-11-20' },
    { _id: '2', title: 'Frontend Developer', updatedAt: '2026-11-22' },
    { _id: '3', title: 'Software Engineer', updatedAt: '2026-11-25' },
    { _id: '4', title: 'MERN Stack Developer', updatedAt: '2026-11-28' }
  ];

  return (
    <div className='mx-10'>

      <div className='max-w-7xl mx-10 px-4 py-8'>
        <p className='text-2xl font-medium bg-gradient-to-r from-slate-600 to-slate-700
        bg-clip-text text-transparent sm:hidden'>
          Welcome, Haroon
        </p>
      </div>

      <div className='flex mr-5 gap-4'>

        <button className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center
        justify-center rounded-lg gap-2 text-slate-600 border border-dashed
        border-slate-300 group hover:border-indigo-500 transition-all
        duration-300 cursor-pointer'>

          <PlusIcon className='size-11 transition-all duration-300 p-2.5
          bg-gradient-to-r from-indigo-300 to-indigo-500 rounded-full text-white' />

          <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>
            Create Resume
          </p>
        </button>

        <button className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center
        justify-center rounded-lg gap-2 text-slate-600 border border-dashed
        border-slate-300 group hover:border-purple-500 transition-all
        duration-300 cursor-pointer'>

          <UploadIcon className='size-11 transition-all duration-300 p-2.5
          bg-gradient-to-r from-purple-300 to-purple-500 rounded-full text-white' />

          <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>
            Upload Existing
          </p>
        </button>

      </div>

      <hr className='border-slate-300 my-6 sm:w-[305px]' />

      <div className='grid grid-cols-2 sm:flex flex-wrap gap-4'>

        {allResume.map((resume, index) => {

          const baseColor = colors[index % colors.length];

          return (
            <button
              key={resume._id}
              className={`relative w-full sm:max-w-36 h-48 flex flex-col items-center
              justify-center rounded-lg gap-2 border group hover:shadow-lg
              transition-all duration-300 cursor-pointer bg-gradient-to-r ${baseColor}`}
            >

              <FilePenLineIcon className='size-7 group-hover:scale-105 transition-all' />

              <p className='text-sm group-hover:scale-105 transition-all px-2 text-center'>
                {resume.title}
              </p>

              <p className='absolute bottom-1 text-[11px] text-slate-500
              group-hover:text-slate-700 transition-all duration-300 px-2 text-center'>
                Update on {new Date(resume.updatedAt).toLocaleDateString()}
              </p>

              <div className='absolute top-1 right-1 group-hover:flex items-center hidden'>

                <Trash2Icon className='size-7 p-1.5 hover:bg-white/50 rounded
                text-slate-800 transition-colors' />

                <PencilIcon className='size-7 p-1.5 hover:bg-white/50 rounded
                text-slate-800 transition-colors' />

              </div>

            </button>
          )
        })}

      </div>

    </div>
  )
}

export default Dashboard
