import { calculateScore } from '../utils/scoreCalculator';
import { extractKeywords, findMatches } from '../utils/textProcessor';

export async function analyzeMatch(resumeData, jobData) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const resumeText = resumeData.content;
  const jobText = jobData.content;
  
  // Extract keywords and skills
  const resumeKeywords = extractKeywords(resumeText);
  const jobKeywords = extractKeywords(jobText);
  
  // Find matches
  const matches = findMatches(resumeKeywords, jobKeywords);
  
  // Calculate component scores
  const scores = calculateScore(resumeData, jobData, matches);
  
  // Generate suggestions
  const suggestions = generateSuggestions(resumeData, jobData, matches);
  
  // Generate cover letter
  const coverLetter = generateCoverLetter(resumeData, jobData);

  return {
    overallScore: scores.overall,
    scoreBreakdown: scores.breakdown,
    matches: matches,
    suggestions: suggestions,
    coverLetter: coverLetter,
    highlights: {
      resume: highlightText(resumeText, matches.matched),
      job: highlightText(jobText, matches.matched)
    }
  };
}

function generateSuggestions(resumeData, jobData, matches) {
  const suggestions = [];
  
  // Missing skills suggestions
  if (matches.missing.length > 0) {
    suggestions.push({
      type: 'skills',
      title: 'Add Missing Skills',
      description: `Consider adding these relevant skills to your resume: ${matches.missing.slice(0, 5).join(', ')}`,
      priority: 'high'
    });
  }
  
  // Experience bullet improvements
  suggestions.push({
    type: 'experience',
    title: 'Improve Experience Bullets',
    description: 'Quantify your achievements with specific metrics and results',
    examples: [
      'Instead of: "Developed web applications"',
      'Try: "Developed 5+ responsive web applications serving 10,000+ users, improving user engagement by 25%"'
    ],
    priority: 'medium'
  });
  
  // Keywords optimization
  suggestions.push({
    type: 'keywords',
    title: 'Optimize Keywords',
    description: 'Include more job-specific keywords naturally throughout your resume',
    priority: 'medium'
  });
  
  // ATS formatting
  suggestions.push({
    type: 'formatting',
    title: 'ATS-Friendly Formatting',
    description: 'Use standard section headers and simple formatting for better ATS parsing',
    priority: 'low'
  });

  return suggestions;
}

function generateCoverLetter(resumeData, jobData) {
  return `Dear Hiring Manager,

I am writing to express my strong interest in the position described in your job posting. After reviewing the requirements, I believe my background and skills make me an excellent candidate for this role.

My experience includes:
• Strong technical skills in the technologies mentioned in your posting
• Proven track record of delivering high-quality solutions
• Excellent problem-solving and communication abilities

I am particularly excited about the opportunity to contribute to your team and would welcome the chance to discuss how my skills and experience align with your needs.

Thank you for your consideration. I look forward to hearing from you.

Best regards,
[Your Name]

---
Note: This is a template cover letter. Customize it with specific details from your resume and the job description for best results.`;
}

function highlightText(text, keywords) {
  let highlightedText = text;
  keywords.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
    highlightedText = highlightedText.replace(regex, `<mark class="bg-yellow-200 px-1 rounded">$&</mark>`);
  });
  return highlightedText;
}