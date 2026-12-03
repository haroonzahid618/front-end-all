
import React from 'react';
import ResumePreview from '../components/ResumePreview';
import { ArrowLeftIcon, Download } from 'lucide-react';

const Preview = () => {

  const resumeData = {
    template: 'classic',
    accent_color: '#3B82F6'
  };

  return (
    <div className='bg-slate-100 min-h-screen py-10'>

      <div className='max-w-3xl mx-auto'>

        <div className="flex justify-end mb-4 print:hidden">

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Download size={18} />
            Download PDF
          </button>

        </div>

        <ResumePreview
          data={resumeData}
          templates={resumeData.template}
          accentColor={resumeData.accent_color}
        />

      </div>

    </div>
  );
};

export default Preview;
