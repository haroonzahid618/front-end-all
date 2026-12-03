
import { PlusIcon, Sparkles, X } from 'lucide-react';
import React from 'react';

const SkillsForm = () => {

    return (
        <div className='space-y-4'>

            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>
                    Skills
                </h3>

                <p className='text-gray-500 text-sm'>
                    Add your technical and soft skills
                </p>
            </div>

            <div className='flex gap-2'>

                <input
                    type="text"
                    placeholder='Enter a Skills...'
                    className='flex-1 px-3 py-2 text-sm'
                />

                <button className='flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg'>
                    <PlusIcon className='size-4' />
                    Add
                </button>

            </div>

            <div className='flex flex-wrap gap-2'>

                <span className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm'>
                    HTML
                    <button className='ml-1 rounded-full p-0.5 hover:bg-blue-200'>
                        <X className='w-3 h-3' />
                    </button>
                </span>

                <span className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm'>
                    CSS
                    <button className='ml-1 rounded-full p-0.5 hover:bg-blue-200'>
                        <X className='w-3 h-3' />
                    </button>
                </span>

                <span className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm'>
                    JavaScript
                    <button className='ml-1 rounded-full p-0.5 hover:bg-blue-200'>
                        <X className='w-3 h-3' />
                    </button>
                </span>

            </div>

        </div>
    );
};

export default SkillsForm;
