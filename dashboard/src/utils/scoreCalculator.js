import { extractExperience, extractEducation } from './textProcessor';

export function calculateScore(resumeData, jobData, matches) {
  // Component weights (must sum to 100%)
  const weights = {
    skills: 0.40,      // 40%
    experience: 0.25,  // 25%
    education: 0.10,   // 10%
    formatting: 0.10,  // 10%
    keywords: 0.15     // 15%
  };
  
  // Calculate individual component scores (0-1 scale)
  const skillsScore = calculateSkillsScore(matches);
  const experienceScore = calculateExperienceScore(resumeData, jobData);
  const educationScore = calculateEducationScore(resumeData, jobData);
  const formattingScore = calculateFormattingScore(resumeData);
  const keywordsScore = calculateKeywordsScore(matches);
  
  // Apply weights and calculate final score
  const weightedScores = {
    skills: skillsScore * weights.skills,
    experience: experienceScore * weights.experience,
    education: educationScore * weights.education,
    formatting: formattingScore * weights.formatting,
    keywords: keywordsScore * weights.keywords
  };
  
  // Sum weighted scores
  const overallScore = Object.values(weightedScores).reduce((sum, score) => sum + score, 0);
  
  return {
    overall: Math.round(overallScore * 100), // Convert to 0-100 scale
    breakdown: {
      skills: Math.round(skillsScore * 100),
      experience: Math.round(experienceScore * 100),
      education: Math.round(educationScore * 100),
      formatting: Math.round(formattingScore * 100),
      keywords: Math.round(keywordsScore * 100)
    },
    weights: {
      skills: Math.round(weights.skills * 100),
      experience: Math.round(weights.experience * 100),
      education: Math.round(weights.education * 100),
      formatting: Math.round(weights.formatting * 100),
      keywords: Math.round(weights.keywords * 100)
    }
  };
}

function calculateSkillsScore(matches) {
  // Base score from match rate
  const baseScore = Math.min(matches.matchRate * 1.2, 1.0); // Slight boost, cap at 1.0
  
  // Bonus for high number of matches
  const matchBonus = Math.min(matches.matched.length / 10, 0.2); // Up to 20% bonus
  
  return Math.min(baseScore + matchBonus, 1.0);
}

function calculateExperienceScore(resumeData, jobData) {
  const resumeExp = extractExperience(resumeData.content);
  const jobExp = extractExperience(jobData.content);
  
  let score = 0.7; // Base score
  
  // Years of experience comparison
  if (resumeExp.yearsOfExperience >= jobExp.yearsOfExperience) {
    score += 0.2;
  } else if (resumeExp.yearsOfExperience >= jobExp.yearsOfExperience * 0.8) {
    score += 0.1;
  }
  
  // Experience level comparison
  const levelMap = { 'junior': 1, 'mid': 2, 'senior': 3 };
  const resumeLevel = levelMap[resumeExp.experienceLevel] || 2;
  const jobLevel = levelMap[jobExp.experienceLevel] || 2;
  
  if (resumeLevel >= jobLevel) {
    score += 0.1;
  }
  
  return Math.min(score, 1.0);
}

function calculateEducationScore(resumeData, jobData) {
  const resumeEd = extractEducation(resumeData.content);
  const jobEd = extractEducation(jobData.content);
  
  const degreeMap = { 'none': 0, 'bachelor': 1, 'master': 2, 'phd': 3 };
  const resumeDegree = degreeMap[resumeEd.highestDegree] || 0;
  const jobDegree = degreeMap[jobEd.highestDegree] || 0;
  
  if (resumeDegree >= jobDegree) {
    return 1.0;
  } else if (resumeDegree === jobDegree - 1) {
    return 0.8;
  } else {
    return 0.6;
  }
}

function calculateFormattingScore(resumeData) {
  let score = 0.8; // Base score for uploaded file
  
  // File type bonus
  if (resumeData.fileType === 'application/pdf') {
    score += 0.1;
  }
  
  // Structure bonus (mock - in real implementation would analyze sections)
  if (resumeData.sections && Object.keys(resumeData.sections).length >= 3) {
    score += 0.1;
  }
  
  return Math.min(score, 1.0);
}

function calculateKeywordsScore(matches) {
  // Similar to skills but focuses on keyword density
  const baseScore = matches.matchRate;
  
  // Penalty for too few matches
  if (matches.matched.length < 3) {
    return baseScore * 0.7;
  }
  
  return Math.min(baseScore * 1.1, 1.0);
}