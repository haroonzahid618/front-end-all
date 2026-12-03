
import { BriefcaseBusiness, Globe, Linkedin, Mail, MapPin, Phone, User } from 'lucide-react';
import React from 'react';

const PersonalInfo = () => {

    const fields = [
        { key: 'full_name', label: 'Full Name', icon: User, type: 'text', required: true },
        { key: 'email', label: 'Email Address', icon: Mail, type: 'email', required: true },
        { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel' },
        { key: 'location', label: 'Location', icon: MapPin, type: 'text' },
        { key: 'profession', label: 'Profession', icon: BriefcaseBusiness, type: 'text' },
        { key: 'linkedin', label: 'Linkedin Profile', icon: Linkedin, type: 'url' },
        { key: 'website', label: 'Personal Website', icon: Globe, type: 'url' }
    ];

    return (
        <div>

            <h3 className='text-lg font-semibold text-gray-900'>
                Personal Information
            </h3>

            <p className='text-sm text-gray-600'>
                Get Started with the personal information
            </p>

            <div className='flex items-center gap-2'>

                <label>
                    <div className='inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-700 cursor-pointer'>
                        <User className='size-10 px-2.5 border rounded-full' />
                        Upload your image
                    </div>
                </label>

                <div className='flex flex-col gap-1 pl-4 text-sm'>
                    <p>Remove Background</p>

                    <label className='inline-flex items-center gap-3 text-gray-900 cursor-pointer'>
                        <input
                            type="checkbox"
                            className='sr-only peer'
                        />

                        <div className='w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-200'>
                        </div>
                    </label>
                </div>

            </div>

            {fields.map((field) => {
                const Icon = field.icon;

                return (
                    <div key={field.key} className='space-y-1 mt-5'>

                        <label className='flex items-center gap-2 text-sm font-medium text-gray-600'>
                            <Icon className='size-4' />
                            {field.label}

                            {field.required && (
                                <span className='text-red-500'>*</span>
                            )}
                        </label>

                        <input
                            type={field.type}
                            className='mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 text-sm'
                            placeholder={`Enter your ${field.label.toLowerCase()}`}
                        />

                    </div>
                );
            })}

        </div>
    );
};

export default PersonalInfo;
