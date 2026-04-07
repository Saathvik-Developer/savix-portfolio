import React, { useState } from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import WindowControls from '#components/WindowControls.jsx'

const Resume = () => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const response = await fetch('/files/resume.pdf');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Saathvik_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed', error);
      window.open('/files/resume.pdf', '_blank');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="resume" />
        <h2>Resume</h2>
        <button 
          onClick={handleDownload}
          disabled={downloading}
          className="text-xs bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-3 py-1 rounded shadow cursor-pointer transition-colors"
          title="Download PDF"
        >
          {downloading ? 'Downloading...' : 'Download'}
        </button>
      </div>
      <div className="w-full relative bg-zinc-800" style={{ height: 'calc(100vh - 8rem)', minHeight: '500px' }}>
        <iframe 
          src="/files/resume.pdf" 
          title="Saathvik Resume"
          className="absolute top-0 left-0 w-full h-full border-none rounded-b-lg"
        />
      </div>
    </>
  )
}
const ResumeWindow = WindowWrapper(Resume, 'resume')
export default ResumeWindow
