
import { GraduationCap, PlusIcon, Trash2 } from 'lucide-react';
import React from 'react';

const EducationForm = () => {

    return (
        <div className='space-y-4'>

            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='flex items-center gap-2 text-lg text-gray-900 font-semibold'>
                        Education
                    </h3>
                    <p className='text-sm text-gray-500'>
                        Add your education details
                    </p>
                </div>

                <button className='flex items-center gap-2 px-3 py-1 text-sm rounded bg-green-100 hover:bg-green-200 text-green-700'>
                    <PlusIcon className='size-4' />
                    Add Education
                </button>
            </div>

            <div className='text-center py-8 text-gray-500'>
                <GraduationCap className='w-12 h-12 mx-auto mb-3 text-gray-300' />
                <p>No education added yet.</p>
                <p className='text-sm'>
                    Click "Add Education" to get started.
                </p>
            </div>

            <div className='space-y-4'>

                <div className='p-4 border border-gray-300 rounded-lg space-y-3'>

                    <div className='flex justify-between items-start'>
                        <h4>Education # 1</h4>

                        <button className='text-red-500 hover:text-red-700 transition-colors'>
                            <Trash2 className='size-4' />
                        </button>
                    </div>

                    <div className='grid md:grid-cols-2 gap-3'>

                        <input
                            type='text'
                            placeholder='Institution Name'
                            className='px-3 py-2 rounded-lg text-sm border border-gray-200'
                        />

                        <input
                            type='text'
                            placeholder='Degree (eg: Bachelor, Master)'
                            className='px-3 py-2 rounded-lg text-sm border border-gray-200'
                        />

                        <input
                            type='text'
                            placeholder='Field of Study'
                            className='px-3 py-2 rounded-lg text-sm border border-gray-200'
                        />

                        <input
                            type='month'
                            className='px-3 py-2 rounded-lg text-sm disabled:bg-gray-100 border border-gray-200'
                        />

                    </div>

                    <input
                        type='text'
                        placeholder='GPA (Optional)'
                        className='px-3 py-2 rounded-lg text-sm border border-gray-200'
                    />

                </div>

            </div>

        </div>
    );
};

export default EducationForm;
