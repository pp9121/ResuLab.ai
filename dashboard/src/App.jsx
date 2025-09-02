import React, { useState } from 'react';
import ResumeUploader from './components/ResumeUploader';
import JobDescriptionInput from './components/JobDescriptionInput';
import MatchResults from './components/MatchResults';
import { analyzeMatch } from './services/analysisService';

function App() {
  const [currentStep, setCurrentStep] = useState('upload');
  const [resumeData, setResumeData] = useState(null);
  const [jobData, setJobData] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResumeUpload = (data) => {
    setResumeData(data);
    setCurrentStep('job');
  };

  const handleJobSubmit = async (data) => {
    setJobData(data);
    setLoading(true);
    
    // Simulate AI processing delay
    setTimeout(async () => {
      const results = await analyzeMatch(resumeData, data);
      setAnalysisResults(results);
      setLoading(false);
      setCurrentStep('results');
    }, 2000);
  };

  const resetAnalysis = () => {
    setCurrentStep('upload');
    setResumeData(null);
    setJobData(null);
    setAnalysisResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-6 shadow-2xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-4 animate-fade-in">
            ResuMatch AI
          </h1>
          <p className="text-xl text-purple-100 font-light max-w-2xl mx-auto leading-relaxed">
            Transform your career with AI-powered resume analysis and intelligent job matching
          </p>
          
          {/* Progress indicator */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${currentStep === 'upload' ? 'text-purple-300' : 'text-purple-500'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'upload' ? 'bg-purple-500 text-white' : 
                  resumeData ? 'bg-green-500 text-white' : 'bg-purple-800 text-purple-300'
                }`}>
                  1
                </div>
                <span className="text-sm font-medium">Upload</span>
              </div>
              <div className={`w-8 h-0.5 ${resumeData ? 'bg-green-500' : 'bg-purple-800'}`}></div>
              <div className={`flex items-center space-x-2 ${currentStep === 'job' ? 'text-purple-300' : 'text-purple-500'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'job' ? 'bg-purple-500 text-white' : 
                  jobData ? 'bg-green-500 text-white' : 'bg-purple-800 text-purple-300'
                }`}>
                  2
                </div>
                <span className="text-sm font-medium">Job Info</span>
              </div>
              <div className={`w-8 h-0.5 ${jobData ? 'bg-green-500' : 'bg-purple-800'}`}></div>
              <div className={`flex items-center space-x-2 ${currentStep === 'results' ? 'text-purple-300' : 'text-purple-500'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'results' ? 'bg-purple-500 text-white' : 
                  analysisResults ? 'bg-green-500 text-white' : 'bg-purple-800 text-purple-300'
                }`}>
                  3
                </div>
                <span className="text-sm font-medium">Analysis</span>
              </div>
            </div>
          </div>
        </header>

        <div className="animate-slide-up">
          {currentStep === 'upload' && (
            <ResumeUploader onUpload={handleResumeUpload} />
          )}

          {currentStep === 'job' && (
            <JobDescriptionInput 
              onSubmit={handleJobSubmit}
              onBack={() => setCurrentStep('upload')}
            />
          )}

          {(currentStep === 'results' || loading) && (
            <MatchResults 
              results={analysisResults}
              loading={loading}
              onReset={resetAnalysis}
              resumeData={resumeData}
              jobData={jobData}
            />
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default App;