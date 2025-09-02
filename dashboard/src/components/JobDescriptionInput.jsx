import React, { useState } from 'react';
import { ArrowLeft, Briefcase, Upload, Sparkles } from 'lucide-react';

export default function JobDescriptionInput({ onSubmit, onBack }) {
  const [jobText, setJobText] = useState('');
  const [inputMethod, setInputMethod] = useState('paste'); // 'paste' or 'upload'
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!jobText.trim()) return;
    
    setLoading(true);
    const jobData = {
      content: jobText,
      inputMethod: inputMethod
    };
    
    onSubmit(jobData);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setJobText(e.target.result);
      };
      reader.readAsText(file);
    }
  };

  const sampleJobDescription = `Senior Software Engineer - AI/ML Team

We are seeking a talented Senior Software Engineer to join our AI/ML team. The ideal candidate will have strong experience in Python, machine learning frameworks, and web development.

Key Responsibilities:
• Design and implement machine learning models and algorithms
• Develop scalable web applications using React and Node.js
• Collaborate with data scientists and product teams
• Optimize model performance and deployment pipelines
• Mentor junior developers and contribute to technical decisions

Required Qualifications:
• Bachelor's degree in Computer Science or related field
• 5+ years of software development experience
• Strong proficiency in Python, JavaScript, and SQL
• Experience with machine learning frameworks (TensorFlow, PyTorch)
• Knowledge of React, Node.js, and modern web technologies
• Experience with cloud platforms (AWS, GCP, or Azure)
• Strong problem-solving and communication skills

Preferred Qualifications:
• Master's degree in Computer Science or AI/ML
• Experience with MLOps and model deployment
• Knowledge of data engineering and ETL processes
• Previous experience in a senior or lead role`;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="group mr-4 p-3 text-purple-200 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/10"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform duration-300" />
          </button>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mr-3 flex items-center justify-center">
              <Briefcase className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">
              Add Job Description
            </h2>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setInputMethod('paste')}
              className={`group flex items-center px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border ${
                inputMethod === 'paste'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-white/20 shadow-lg'
                  : 'bg-white/10 text-purple-200 hover:text-white hover:bg-white/20 border-white/10'
              }`}
            >
              <Briefcase className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Paste Text
            </button>
            <button
              onClick={() => setInputMethod('upload')}
              className={`group flex items-center px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border ${
                inputMethod === 'upload'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-white/20 shadow-lg'
                  : 'bg-white/10 text-purple-200 hover:text-white hover:bg-white/20 border-white/10'
              }`}
            >
              <Upload className="h-4 w-4 mr-2 group-hover:translate-y-0.5 transition-transform duration-300" />
              Upload File
            </button>
          </div>

          {inputMethod === 'paste' ? (
            <div>
              <textarea
                value={jobText}
                onChange={(e) => setJobText(e.target.value)}
                placeholder="Paste the job description here..."
                className="w-full h-64 p-6 bg-white/5 border border-white/20 rounded-xl resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm text-white placeholder-purple-300 transition-all duration-300"
              />
              <div className="mt-4 flex justify-between items-center">
                <p className="text-sm text-purple-200">
                  {jobText.length} characters
                </p>
                <button
                  onClick={() => setJobText(sampleJobDescription)}
                  className="group text-sm text-purple-300 hover:text-white underline decoration-purple-400 hover:decoration-white transition-all duration-300"
                >
                  <span className="flex items-center">
                    <Sparkles className="w-3 h-3 mr-1 group-hover:rotate-12 transition-transform duration-300" />
                    Use sample job description
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-purple-300/50 rounded-xl p-12 text-center hover:border-purple-300 hover:bg-white/5 transition-all duration-300">
              <Upload className="h-16 w-16 text-purple-300 mx-auto mb-6" />
              <p className="text-white text-lg font-medium mb-2">Upload a text file with the job description</p>
              <p className="text-purple-200 text-sm mb-6">Drag and drop or click to browse</p>
              <input
                type="file"
                accept=".txt"
                onChange={handleFileUpload}
                className="hidden"
                id="job-file-upload"
              />
              <label
                htmlFor="job-file-upload"
                className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl inline-flex items-center"
              >
                <Upload className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform duration-300" />
                Choose File
              </label>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onBack}
            className="group px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-purple-200 hover:text-white rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
          >
            <span className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              Back
            </span>
          </button>
          <button
            onClick={handleSubmit}
            disabled={!jobText.trim() || loading}
            className="group px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
          >
            <span className="flex items-center">
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white mr-2"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  Analyze Match
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}