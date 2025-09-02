import React from 'react';
import { RotateCcw, Download, Share2, Trophy, Target, TrendingUp } from 'lucide-react';
import ScoreBreakdown from './ScoreBreakdown';
import Suggestions from './Suggestions';

export default function MatchResults({ results, loading, onReset, resumeData, jobData }) {
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 text-center">
          <div className="relative mb-8">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-300/30 border-t-purple-400 mx-auto"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 animate-pulse mx-auto w-20 h-20"></div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Analyzing Your Match
          </h2>
          <p className="text-purple-200 text-lg mb-8">
            Our AI is comparing your resume with the job description...
          </p>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex justify-between text-sm text-purple-200 mb-3">
              <span>Processing steps:</span>
              <span>3/4</span>
            </div>
            <div className="w-full bg-purple-900/50 rounded-full h-3 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full w-3/4 transition-all duration-1000 animate-pulse"></div>
            </div>
            <div className="mt-3 text-sm text-purple-300">
              Calculating semantic similarity and generating suggestions...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!results) return null;

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBgGradient = (score) => {
    if (score >= 80) return 'from-green-500/20 to-emerald-500/20';
    if (score >= 60) return 'from-yellow-500/20 to-orange-500/20';
    return 'from-red-500/20 to-pink-500/20';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return <Trophy className="h-8 w-8 text-green-400" />;
    if (score >= 60) return <Target className="h-8 w-8 text-yellow-400" />;
    return <TrendingUp className="h-8 w-8 text-red-400" />;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header with overall score */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">
              Match Analysis Complete
            </h2>
            <p className="text-purple-200 text-lg">
              Resume: {resumeData?.fileName}
            </p>
          </div>
          <button
            onClick={onReset}
            className="group flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/20"
          >
            <RotateCcw className="h-5 w-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
            New Analysis
          </button>
        </div>

        <div className="flex items-center justify-center mb-10">
          <div className={`relative w-40 h-40 rounded-full bg-gradient-to-r ${getScoreBgGradient(results.overallScore)} flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-2xl`}>
            <div className="text-center">
              <div className={`text-5xl font-bold ${getScoreColor(results.overallScore)} mb-1`}>
                {results.overallScore}
              </div>
              <div className="text-white/80 text-sm font-medium">
                Match Score
              </div>
            </div>
            <div className="absolute -top-4 -right-4">
              {getScoreIcon(results.overallScore)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 backdrop-blur-sm border border-white/10 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl font-bold text-blue-400 mb-2">
              {results.matches.matched.length}
            </div>
            <div className="text-white/80 text-sm font-medium">Skills Matched</div>
          </div>
          <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-6 backdrop-blur-sm border border-white/10 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl font-bold text-orange-400 mb-2">
              {results.matches.missing.length}
            </div>
            <div className="text-white/80 text-sm font-medium">Skills Missing</div>
          </div>
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-6 backdrop-blur-sm border border-white/10 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl font-bold text-green-400 mb-2">
              {Math.round(results.matches.matchRate * 100)}%
            </div>
            <div className="text-white/80 text-sm font-medium">Match Rate</div>
          </div>
        </div>
      </div>

      {/* Score breakdown */}
      <ScoreBreakdown 
        breakdown={results.scoreBreakdown}
        weights={results.scoreBreakdown.weights}
      />

      {/* Suggestions */}
      <Suggestions suggestions={results.suggestions} />

      {/* Cover letter */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white">
            Generated Cover Letter
          </h3>
          <div className="flex space-x-3">
            <button className="group flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/20 text-sm">
              <Download className="h-4 w-4 mr-2 group-hover:translate-y-0.5 transition-transform duration-300" />
              Download
            </button>
            <button className="group flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/20 text-sm">
              <Share2 className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Copy
            </button>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-6 backdrop-blur-sm border border-white/10">
          <pre className="whitespace-pre-wrap text-sm text-white/90 font-sans leading-relaxed">
            {results.coverLetter}
          </pre>
        </div>
      </div>

      {/* Matched keywords */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
        <h3 className="text-2xl font-bold text-white mb-6">
          Keyword Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-green-400 mb-4 flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
              Matched Keywords
            </h4>
            <div className="flex flex-wrap gap-2">
              {results.matches.matched.map((keyword, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 rounded-full text-sm border border-green-400/30 backdrop-blur-sm hover:scale-105 transition-transform duration-200"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-red-400 mb-4 flex items-center">
              <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
              Missing Keywords
            </h4>
            <div className="flex flex-wrap gap-2">
              {results.matches.missing.slice(0, 10).map((keyword, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-gradient-to-r from-red-500/20 to-pink-500/20 text-red-300 rounded-full text-sm border border-red-400/30 backdrop-blur-sm hover:scale-105 transition-transform duration-200"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}