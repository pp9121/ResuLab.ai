# ResuMatch AI - MVP Development Plan

## Core Files to Create/Modify

### 1. Frontend Components (React)
- **src/components/ResumeUploader.jsx** - File upload component for resumes
- **src/components/JobDescriptionInput.jsx** - Text area/upload for job descriptions  
- **src/components/MatchResults.jsx** - Display match score and breakdown
- **src/components/ScoreBreakdown.jsx** - Visual breakdown of scoring components
- **src/components/Suggestions.jsx** - Display resume improvement suggestions
- **src/data/mockAnalysis.js** - Mock data for AI analysis results

### 2. Core App Structure
- **src/App.jsx** - Main app with routing between upload and results
- **index.html** - Update title to "ResuMatch AI"

### 3. Backend Simulation (Frontend-only MVP)
- **src/services/analysisService.js** - Mock AI analysis service
- **src/utils/textProcessor.js** - Basic text processing utilities
- **src/utils/scoreCalculator.js** - Mock scoring algorithm

## MVP Features Implementation
1. ✅ File upload for resumes (PDF/DOCX/TXT support)
2. ✅ Job description text input
3. ✅ Mock AI analysis with realistic scoring
4. ✅ Score breakdown visualization (skills, experience, education, formatting, keywords)
5. ✅ Highlighted matches in text
6. ✅ Basic resume improvement suggestions
7. ✅ Simple cover letter template generation

## Scoring Components (Weights)
- Skills Match: 40%
- Experience: 25% 
- Education: 10%
- Formatting/ATS: 10%
- Keywords: 15%

## File Limit
Maximum 8 files to maintain simplicity and ensure high success rate.