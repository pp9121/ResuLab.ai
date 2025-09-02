export function extractKeywords(text) {
  // Common technical skills and keywords
  const techSkills = [
    'javascript', 'python', 'react', 'node.js', 'sql', 'html', 'css', 'java',
    'machine learning', 'data analysis', 'tensorflow', 'pytorch', 'aws', 'docker',
    'kubernetes', 'git', 'agile', 'scrum', 'api', 'database', 'mongodb', 'postgresql',
    'typescript', 'vue.js', 'angular', 'express', 'flask', 'django', 'redis',
    'elasticsearch', 'microservices', 'devops', 'ci/cd', 'jenkins', 'terraform'
  ];
  
  const softSkills = [
    'leadership', 'communication', 'teamwork', 'problem solving', 'analytical',
    'project management', 'collaboration', 'mentoring', 'strategic thinking'
  ];
  
  const allSkills = [...techSkills, ...softSkills];
  const textLower = text.toLowerCase();
  
  const foundKeywords = allSkills.filter(skill => 
    textLower.includes(skill.toLowerCase())
  );
  
  // Also extract years of experience patterns
  const experiencePattern = /(\d+)\+?\s*years?\s*(of\s*)?(experience|exp)/gi;
  const experienceMatches = text.match(experiencePattern) || [];
  
  return [...foundKeywords, ...experienceMatches];
}

export function findMatches(resumeKeywords, jobKeywords) {
  const resumeSet = new Set(resumeKeywords.map(k => k.toLowerCase()));
  const jobSet = new Set(jobKeywords.map(k => k.toLowerCase()));
  
  const matched = [...jobSet].filter(keyword => resumeSet.has(keyword));
  const missing = [...jobSet].filter(keyword => !resumeSet.has(keyword));
  
  return {
    matched,
    missing,
    matchRate: matched.length / (jobKeywords.length || 1)
  };
}

export function extractExperience(text) {
  // Simple pattern matching for years of experience
  const patterns = [
    /(\d+)\+?\s*years?\s*(of\s*)?(experience|exp)/gi,
    /(senior|lead|principal|staff)/gi,
    /(junior|entry|associate)/gi
  ];
  
  let experienceLevel = 'mid';
  let yearsOfExperience = 0;
  
  patterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach(match => {
        if (match.includes('senior') || match.includes('lead')) {
          experienceLevel = 'senior';
        } else if (match.includes('junior') || match.includes('entry')) {
          experienceLevel = 'junior';
        }
        
        const yearMatch = match.match(/\d+/);
        if (yearMatch) {
          yearsOfExperience = Math.max(yearsOfExperience, parseInt(yearMatch[0]));
        }
      });
    }
  });
  
  return { experienceLevel, yearsOfExperience };
}

export function extractEducation(text) {
  const degreePatterns = [
    /bachelor|b\.?s\.?|b\.?a\.?/gi,
    /master|m\.?s\.?|m\.?a\.?|mba/gi,
    /phd|ph\.?d\.?|doctorate/gi
  ];
  
  let highestDegree = 'none';
  
  degreePatterns.forEach((pattern, index) => {
    if (text.match(pattern)) {
      const degrees = ['bachelor', 'master', 'phd'];
      highestDegree = degrees[index];
    }
  });
  
  return { highestDegree };
}