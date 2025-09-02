import React, { useState } from 'react';
import { ChevronDown, ChevronRight, AlertTriangle, CheckCircle, Info, Lightbulb, Sparkles } from 'lucide-react';

export default function Suggestions({ suggestions }) {
  const [expandedSuggestions, setExpandedSuggestions] = useState(new Set([0]));

  const toggleSuggestion = (index) => {
    const newExpanded = new Set(expandedSuggestions);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSuggestions(newExpanded);
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-400" />;
      case 'medium':
        return <Info className="h-5 w-5 text-yellow-400" />;
      case 'low':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      default:
        return <Lightbulb className="h-5 w-5 text-blue-400" />;
    }
  };

  const getPriorityGradient = (priority) => {
    switch (priority) {
      case 'high':
        return 'from-red-500/20 to-pink-500/20 border-red-400/30';
      case 'medium':
        return 'from-yellow-500/20 to-orange-500/20 border-yellow-400/30';
      case 'low':
        return 'from-green-500/20 to-emerald-500/20 border-green-400/30';
      default:
        return 'from-blue-500/20 to-purple-500/20 border-blue-400/30';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'skills':
        return '🎯';
      case 'experience':
        return '💼';
      case 'keywords':
        return '🔍';
      case 'formatting':
        return '📄';
      default:
        return '💡';
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-gradient-to-r from-red-500/20 to-pink-500/20 text-red-300 border-red-400/30',
      medium: 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 border-yellow-400/30',
      low: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border-green-400/30'
    };
    
    return colors[priority] || colors.medium;
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
      <div className="flex items-center mb-8">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mr-3 flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white">
          AI-Powered Suggestions
        </h3>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${getPriorityGradient(suggestion.priority)} border rounded-xl transition-all duration-300 hover:scale-[1.02] backdrop-blur-sm`}
          >
            <div
              className="p-6 cursor-pointer flex items-center justify-between hover:bg-white/5 rounded-xl transition-all duration-200"
              onClick={() => toggleSuggestion(index)}
            >
              <div className="flex items-center space-x-4">
                <div className="text-3xl transform hover:scale-110 transition-transform duration-200">
                  {getTypeIcon(suggestion.type)}
                </div>
                <div className="flex items-center space-x-3">
                  {getPriorityIcon(suggestion.priority)}
                  <h4 className="font-semibold text-white text-lg">
                    {suggestion.title}
                  </h4>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 text-xs font-medium rounded-full border backdrop-blur-sm ${getPriorityBadge(suggestion.priority)}`}>
                  {suggestion.priority} priority
                </span>
                <div className="text-white/60 hover:text-white transition-colors duration-200">
                  {expandedSuggestions.has(index) ? (
                    <ChevronDown className="h-5 w-5" />
                  ) : (
                    <ChevronRight className="h-5 w-5" />
                  )}
                </div>
              </div>
            </div>

            {expandedSuggestions.has(index) && (
              <div className="px-6 pb-6 border-t border-white/10">
                <div className="pt-6">
                  <p className="text-white/90 mb-4 leading-relaxed">
                    {suggestion.description}
                  </p>
                  
                  {suggestion.examples && (
                    <div className="bg-white/5 rounded-xl p-4 mb-4 backdrop-blur-sm border border-white/10">
                      <h5 className="font-medium text-white mb-3 flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Examples:
                      </h5>
                      <div className="space-y-2">
                        {suggestion.examples.map((example, exIndex) => (
                          <p key={exIndex} className="text-sm text-white/80 pl-4 border-l-2 border-purple-400/30">
                            {example}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 text-sm rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl">
                      <span className="flex items-center">
                        <Sparkles className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                        Apply Suggestion
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 backdrop-blur-sm border border-white/10">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
            <Info className="h-4 w-4 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">Pro Tip</h4>
            <p className="text-sm text-purple-100 leading-relaxed">
              Focus on <span className="font-medium text-red-300">high-priority suggestions</span> first for the biggest impact on your match score. 
              Remember to tailor your resume for each specific job application while maintaining accuracy and authenticity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}