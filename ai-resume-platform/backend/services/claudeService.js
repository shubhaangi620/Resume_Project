const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const analyzeResume = async (resumeText) => {
  const prompt = `You are an expert technical recruiter and career coach. Analyze the following resume thoroughly and provide a comprehensive JSON response.

RESUME TEXT:
${resumeText}

Analyze this resume and respond ONLY with a valid JSON object (no markdown, no explanation) with this exact structure:

{
  "overallScore": <number 0-100>,
  "atsScore": <number 0-100>,
  "techStack": [<array of detected technologies/skills>],
  "experienceLevel": "<Fresher|Junior|Mid-level|Senior|Lead>",
  "strengths": [<array of 3-5 specific strengths found in the resume>],
  "weaknesses": [<array of 3-5 specific weaknesses or gaps>],
  "missingSkills": [<array of important skills missing based on their tech stack>],
  "improvements": [
    {
      "category": "<Section name e.g. Summary, Skills, Experience, Projects, Education, Formatting>",
      "suggestion": "<Specific actionable improvement>",
      "priority": "<High|Medium|Low>"
    }
  ],
  "projectRecommendations": [
    {
      "title": "<Project name>",
      "description": "<What to build and why it will help>",
      "techStack": [<technologies to use in this project>],
      "difficulty": "<Beginner|Intermediate|Advanced>",
      "impact": "<Why this project matters for job search>"
    }
  ],
  "formattingFeedback": [<array of formatting/ATS specific feedback>],
  "keywordDensity": {
    "<keyword>": <count>
  },
  "careerPathSuggestion": "<Brief 2-3 sentence career path recommendation based on the resume>",
  "targetRoles": [<array of 5 job titles this person should apply for>]
}

Be specific, actionable, and honest. Score fairly - don't be overly generous. Provide at least 5 project recommendations tailored to their tech stack. Ensure all improvement suggestions are concrete and actionable.`;

  const message = await client.messages.create({
    model: 'claude-opus-4-5-20251101',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: prompt
      }
    ]
  });

  const responseText = message.content[0].text;

  // Extract JSON from response
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to parse AI response as JSON');
  }

  return JSON.parse(jsonMatch[0]);
};

module.exports = { analyzeResume };
