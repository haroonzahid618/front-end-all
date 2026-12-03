
import { Check, Palette } from 'lucide-react';
import React from 'react';

const ColorPicker = () => {
    const Color = [
        { name: 'Blue', value: '#3B82F6' },
        { name: 'Indigo', value: '#6366F1' },
        { name: 'Purple', value: '#8B5CF6' },
        { name: 'Green', value: '#10B891' },
        { name: 'Red', value: '#EF4444' },
        { name: 'Orange', value: '#F97316' },
        { name: 'Teal', value: '#14B8A6' },
        { name: 'Pink', value: '#EC4899' },
        { name: 'Grey', value: '#6B7280' },
        { name: 'Black', value: '#1F2937' },
    ];

    return (
        <div className='relative'>

            <button className='flex items-center gap-1
            text-sm text-purple-600 bg-gradient-to-br
            from-purple-50 to-purple-100
            transition-all px-3 py-2 rounded-lg'>

                <Palette className='size-4' />
                <span className='max-sm:hidden'>Accent</span>

            </button>

            <div className='grid grid-cols-4 w-60 gap-2
            absolute top-full left-0 right-0 p-3 mt-2
            z-10 bg-white rounded-md border
            border-gray-200 shadow-sm'>

                {Color.map((color) => (
                    <div key={color.value}
                        className='relative flex flex-col cursor-pointer'>

                        <div className='w-12 h-12 rounded-full
                        border-2 border-transparent hover:border-black/25'
                            style={{ backgroundColor: color.value }}>
                        </div>

                        <div className='absolute top-0 right-0
                        left-0 bottom-4 flex items-center justify-center'>
                            <Check className='size-5 text-white' />
                        </div>

                        <p className='text-sm text-center mt-1 text-gray-600'>
                            {color.name}
                        </p>

                    </div>
                ))}

            </div>
        </div>
    );
};

export default ColorPicker;
