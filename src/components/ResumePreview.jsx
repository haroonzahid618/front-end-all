
import React from 'react';

const ResumePreview = ({ classes = '' }) => {

    return (
        <div className='w-full bg-gray-100'>

            <div
                id='resume-preview'
                className={"border border-gray-200 print:shadow-none print:border-none" + classes}
            >

            </div>

            <style jsx global>{`
                @page {
                    size: A4;
                    margin: 0;
                }

                @media print {
                    html, body {
                        width: 100%;
                        height: auto;
                        overflow: visible;
                    }

                    body *:not(#resume-preview, #resume-preview *) {
                        visibility: hidden;
                    }

                    #resume-preview,
                    #resume-preview * {
                        visibility: visible;
                    }

                    #resume-preview {
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        height: auto;
                        margin: 0;
                        padding: 15mm 10mm 10mm 10mm;
                        overflow: visible;
                        border: none;
                        box-shadow: none;
                        box-sizing: border-box;
                    }

                    .resume-section {
                        break-inside: avoid;
                    }

                    h1, h2, h3 {
                        break-after: avoid;
                    }
                }
            `}</style>

        </div>
    );
};

export default ResumePreview;
