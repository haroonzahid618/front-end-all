
import { PlusIcon, Trash2 } from 'lucide-react';
import React from 'react';

const ProjectForm = () => {

    return (
        <div>

            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='flex items-center gap-2 text-lg text-gray-900 font-semibold'>
                        Projects
                    </h3>
                    <p className='text-sm text-gray-500'>
                        Add your Project
                    </p>
                </div>

                <button className='flex items-center gap-2 px-3 py-1 text-sm rounded bg-green-100 hover:bg-green-200 text-green-700'>
                    <PlusIcon className='size-4' />
                    Add Project
                </button>
            </div>

            <div className='space-y-4 mt-6'>

                <div className='p-4 border border-gray-300 rounded-lg space-y-3'>

                    <div className='flex justify-between items-start'>
                        <h4>Project # 1</h4>

                        <button className='text-red-500 hover:text-red-700 transition-colors'>
                            <Trash2 className='size-4' />
                        </button>
                    </div>

                    <div className='grid gap-3'>

                        <input
                            type='text'
                            placeholder='Project Name'
                            className='px-3 py-2 rounded-lg text-sm border border-gray-200'
                        />

                        <input
                            type='text'
                            placeholder='Project Type'
                            className='px-3 py-2 rounded-lg text-sm border border-gray-200'
                        />

                        <textarea
                            rows={4}
                            placeholder='Describe your project...'
                            className='w-full px-3 py-2 rounded-lg text-sm border border-gray-200 resize-none'
                        />

                    </div>

                </div>

            </div>

        </div>
    );
};

export default ProjectForm;
