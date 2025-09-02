import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ScoreBreakdown({ breakdown, weights }) {
  const data = [
    {
      name: 'Skills',
      score: breakdown.skills,
      weight: weights?.skills || 40,
      color: '#8B5CF6',
      gradient: 'from-purple-500 to-violet-500'
    },
    {
      name: 'Experience',
      score: breakdown.experience,
      weight: weights?.experience || 25,
      color: '#06B6D4',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      name: 'Education',
      score: breakdown.education,
      weight: weights?.education || 10,
      color: '#10B981',
      gradient: 'from-emerald-500 to-green-500'
    },
    {
      name: 'Formatting',
      score: breakdown.formatting,
      weight: weights?.formatting || 10,
      color: '#F59E0B',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      name: 'Keywords',
      score: breakdown.keywords,
      weight: weights?.keywords || 15,
      color: '#EF4444',
      gradient: 'from-red-500 to-pink-500'
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white/10 backdrop-blur-lg p-4 border border-white/20 rounded-xl shadow-2xl">
          <p className="font-semibold text-white text-lg">{label}</p>
          <p className="text-purple-200 text-sm">
            Score: <span className="font-medium text-white">{data.score}/100</span>
          </p>
          <p className="text-purple-200 text-sm">
            Weight: <span className="font-medium text-white">{data.weight}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
      <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mr-3 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h2a2 2 0 002 2v2a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 00-2 2H9z" />
          </svg>
        </div>
        Score Breakdown
      </h3>
      
      <div className="h-80 mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#E5E7EB' }}
              stroke="rgba(255,255,255,0.3)"
            />
            <YAxis 
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: '#E5E7EB' }}
              stroke="rgba(255,255,255,0.3)"
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {data.map((item, index) => (
          <div key={index} className="text-center group">
            <div 
              className={`w-6 h-6 rounded-lg mx-auto mb-3 bg-gradient-to-r ${item.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
            ></div>
            <div className="text-sm font-semibold text-white mb-1">
              {item.name}
            </div>
            <div className="text-xs text-purple-200">
              {item.score}/100
            </div>
            <div className="text-xs text-purple-300">
              ({item.weight}% weight)
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 backdrop-blur-sm border border-white/10">
        <h4 className="font-semibold text-blue-300 mb-3 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Scoring Methodology
        </h4>
        <p className="text-sm text-purple-100 leading-relaxed">
          Your overall score is calculated using weighted components: <span className="font-medium text-purple-300">Skills (40%)</span>, 
          <span className="font-medium text-cyan-300"> Experience (25%)</span>, <span className="font-medium text-red-300">Keywords (15%)</span>, 
          <span className="font-medium text-green-300"> Education (10%)</span>, and <span className="font-medium text-amber-300">Formatting (10%)</span>. 
          Each component is scored 0-100 based on how well your resume matches the job requirements.
        </p>
      </div>
    </div>
  );
}