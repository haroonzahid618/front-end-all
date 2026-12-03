
import React from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowLeftIcon,
  ChevronLeft,
  ChevronRight,
  Download,
  EyeIcon,
  Share2Icon,
  Sparkles,
  QrCode
} from 'lucide-react';

import PersonalInfo from '../components/PersonalInfo';
import ResumePreview from '../components/ResumePreview';
import TemplatesSelector from '../components/TemplatesSelector';
import ColorPicker from '../components/ColorPicker';
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm';
import ExperienceForm from '../components/ExperienceForm';
import EducationForm from '../components/EducationForm';
import ProjectForm from '../components/ProjectForm';
import SkillsForm from '../components/SkillsForm';

const ResumeBuilder = () => {

  return (
    <div>

      {/* Back to Dashboard */}
      <div className='max-w-7xl mx-auto px-4 py-6'>
        <Link
          to='/app'
          className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'
        >
          <ArrowLeftIcon className='size-4' />
          <p>Back to Dashboard</p>
        </Link>
      </div>

      <div className='max-w-7xl mx-auto px-4 pb-8'>

        <div className='grid lg:grid-cols-12 gap-8'>

          {/* Left Side - Form */}
          <div className='relative lg:col-span-5 rounded-lg overflow-hidden'>

            <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1'>

              <hr className='absolute right-0 left-0 top-0 border-2 border-gray-200' />

              <hr className='absolute top-0 left-0 h-1 bg-gradient-to-r from-green-500 to-green-600 border-none w-0' />

              {/* Header */}
              <div className='flex justify-between items-center mb-6 border-b border-gray-300 py-3'>

                <div className='flex items-center gap-2'>
                  <TemplatesSelector />
                  <ColorPicker />
                </div>

                <div className='flex items-center gap-1'>

                  <button className='flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all'>
                    <ChevronLeft className='size-4' />
                    Previous
                  </button>

                  <button className='flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all'>
                    Next
                    <ChevronRight className='size-4' />
                  </button>

                </div>

              </div>

              {/* Forms */}
              <div className='space-y-6'>

                <PersonalInfo />

                <ProfessionalSummaryForm />

                <ExperienceForm />

                <EducationForm />

                <ProjectForm />

                <SkillsForm />

              </div>

              {/* Save Button */}
              <button className='mt-6 px-4 py-2 text-sm rounded-lg bg-green-100 hover:bg-green-200 text-green-700 font-medium transition-all'>
                Save Changes
              </button>

            </div>

          </div>

          {/* Right Side - Live Preview */}
          <div className='lg:col-span-7 max-lg:mt-6'>

            {/* Action Buttons */}
            <div className='relative w-full mb-4'>

              <div className='flex flex-wrap items-center justify-end gap-2'>

                <button className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring-blue-300 hover:ring font-medium'>
                  <Sparkles className='size-4' />
                  AI Resume Analyze
                </button>

                <button className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 rounded-lg ring-purple-300 hover:ring font-medium'>
                  <QrCode className='size-4' />
                  Generate QR Code
                </button>

                <button className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring-blue-300 hover:ring font-medium'>
                  <Share2Icon className='size-4' />
                  Share
                </button>

                <button className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 rounded-lg ring-purple-300 hover:ring font-medium'>
                  <EyeIcon className='size-4' />
                  Public
                </button>

                <button className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-green-100 to-green-200 text-green-600 rounded-lg ring-green-300 hover:ring font-medium'>
                  <Download className='size-4' />
                  Download PDF
                </button>

              </div>

            </div>

            {/* Resume Preview */}
            <ResumePreview />

          </div>

        </div>

      </div>

    </div>
  );
};

export default ResumeBuilder;
