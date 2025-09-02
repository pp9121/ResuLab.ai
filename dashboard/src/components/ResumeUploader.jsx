import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, Sparkles } from 'lucide-react';

export default function ResumeUploader({ onUpload }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (selectedFile) => {
    setError('');
    
    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'text/plain',
      'image/jpeg',
      'image/png'
    ];
    
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Please upload a PDF, DOCX, TXT, or image file');
      return;
    }

    // Validate file size (5MB limit)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setFile(selectedFile);
    setProcessing(true);

    // Simulate file processing
    setTimeout(() => {
      const mockResumeData = {
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        content: `Mock parsed content from ${selectedFile.name}`,
        sections: {
          contact: "John Doe\njohn.doe@email.com\n(555) 123-4567",
          skills: "JavaScript, React, Python, SQL, Machine Learning, Data Analysis",
          experience: "Software Engineer at TechCorp (2020-2023)\n• Developed web applications using React and Node.js\n• Implemented machine learning models for data analysis\n• Led team of 3 developers on key projects",
          education: "Bachelor of Science in Computer Science\nUniversity of Technology (2016-2020)\nGPA: 3.8/4.0"
        }
      };
      
      setProcessing(false);
      onUpload(mockResumeData);
    }, 1500);
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 hover:bg-white/15 transition-all duration-300">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-4 shadow-lg">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Upload Your Resume
          </h2>
          <p className="text-purple-200">
            Let our AI analyze your resume and unlock your potential
          </p>
        </div>
        
        <div
          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
            dragActive 
              ? 'border-purple-400 bg-purple-500/20 scale-105' 
              : 'border-purple-300/50 hover:border-purple-300 hover:bg-white/5'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="/images/fileupload.jpg"
            onChange={handleChange}
          />
          
          {processing ? (
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-300/30 border-t-purple-400 mb-4"></div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 animate-pulse"></div>
              </div>
              <p className="text-white font-medium mb-2">Processing your resume...</p>
              <p className="text-purple-200 text-sm">Our AI is analyzing your content</p>
            </div>
          ) : file ? (
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <FileText className="h-16 w-16 text-green-400" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <p className="text-white font-semibold text-lg">{file.name}</p>
              <p className="text-green-300 text-sm">Ready for analysis</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="relative mb-6">
                <Upload className="h-16 w-16 text-purple-300" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 animate-pulse"></div>
              </div>
              <p className="text-white text-lg font-medium mb-2">
                Drag and drop your resume here
              </p>
              <p className="text-purple-200 text-sm mb-6">
                or click to browse your files
              </p>
              <button
                onClick={onButtonClick}
                className="group relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
              >
                <span className="relative z-10">Choose File</span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
              </button>
              <p className="text-purple-300 text-xs mt-4">
                Supports PDF, DOCX, TXT, and image files (max 5MB)
              </p>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-500/20 border border-red-400/50 rounded-xl flex items-center backdrop-blur-sm">
            <AlertCircle className="h-5 w-5 text-red-400 mr-3 flex-shrink-0" />
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-2 text-purple-200 text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Your data is processed securely and privately</span>
          </div>
        </div>
      </div>
    </div>
  );
}