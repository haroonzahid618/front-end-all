
import React from 'react'
import { Loader2, Sparkle } from 'lucide-react';

const ProfessionalSummaryForm = () => {

    return (
        <div className='space-y-4'>

            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='flex items-center gap-2 text-lg text-gray-900 font-semibold'>
                        Professional Summary
                    </h3>

                    <p className='text-sm text-gray-500'>
                        Add summary for your resume here
                    </p>
                </div>

                <button className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>

                    <Sparkle className='size-4' />
                    AI Enhance

                </button>
            </div>

            <div className='mt-6'>

                <textarea
                    rows={7}
                    className='w-full p-3 px-4 mt-2 border text-sm border-gray-300 rounded-lg hover:border-green-500 outline-none resize-none'
                    placeholder='Write a professional summary that highlight your key strengths and career objectives...'
                />

                <p className='text-sm text-gray-500 text-center'>
                    Tip: Keep it concise (3,4 sentence) and focus on your most relvent achievement and skill.
                </p>

            </div>

        </div>
    )
}

export default ProfessionalSummaryForm
