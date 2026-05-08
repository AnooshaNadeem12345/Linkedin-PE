import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface SectionScores {
  headline: number;
  about: number;
  experience: number;
  skills: number;
  keywords: number;
}

interface Tips {
  headline: string[];
  about: string[];
  experience: string[];
  skills: string[];
  keywords: string[];
}

interface ScoreResult {
  overall_score: number;
  section_scores: SectionScores;
  tips: Tips;
}

export async function POST(request: NextRequest) {
  try {
    const { profileText } = await request.json();

    if (!profileText || !profileText.trim()) {
      return NextResponse.json(
        { error: 'Profile text is required' },
        { status: 400 }
      );
    }

    const prompt = `You are a LinkedIn profile optimization expert. Analyze the following LinkedIn profile and provide a comprehensive score.

LinkedIn Profile:
${profileText}

Analyze and score the profile across these 5 sections (each worth 0-20 points):
1. Headline (0-20): Clarity, keywords, value proposition
2. About Section (0-20): Storytelling, achievements, CTA
3. Experience (0-20): Detail, impact, quantifiable results
4. Skills (0-20): Relevance, endorsements, variety
5. Keywords & SEO (0-20): Industry keywords, searchability, ATS optimization

For each section, provide exactly 3 actionable tips for improvement.

Return ONLY a valid JSON object with this exact structure (no markdown, no code blocks, just raw JSON):
{
  "overall_score": <sum of all section scores>,
  "section_scores": {
    "headline": <0-20>,
    "about": <0-20>,
    "experience": <0-20>,
    "skills": <0-20>,
    "keywords": <0-20>
  },
  "tips": {
    "headline": ["tip1", "tip2", "tip3"],
    "about": ["tip1", "tip2", "tip3"],
    "experience": ["tip1", "tip2", "tip3"],
    "skills": ["tip1", "tip2", "tip3"],
    "keywords": ["tip1", "tip2", "tip3"]
  }
}`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type');
    }

    // Parse JSON response with error handling
    let result: ScoreResult;
    try {
      // Remove any markdown code blocks if present
      let jsonText = content.text.trim();
      if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json?\n?/g, '').replace(/```\n?$/g, '');
      }

      result = JSON.parse(jsonText);

      // Validate structure
      if (
        typeof result.overall_score !== 'number' ||
        !result.section_scores ||
        !result.tips ||
        typeof result.section_scores.headline !== 'number' ||
        typeof result.section_scores.about !== 'number' ||
        typeof result.section_scores.experience !== 'number' ||
        typeof result.section_scores.skills !== 'number' ||
        typeof result.section_scores.keywords !== 'number' ||
        !Array.isArray(result.tips.headline) ||
        !Array.isArray(result.tips.about) ||
        !Array.isArray(result.tips.experience) ||
        !Array.isArray(result.tips.skills) ||
        !Array.isArray(result.tips.keywords)
      ) {
        throw new Error('Invalid JSON structure');
      }

      // Ensure overall_score is the sum of section scores
      const calculatedTotal =
        result.section_scores.headline +
        result.section_scores.about +
        result.section_scores.experience +
        result.section_scores.skills +
        result.section_scores.keywords;

      result.overall_score = calculatedTotal;

    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      console.error('Raw response:', content.text);
      throw new Error('Failed to parse AI response as valid JSON');
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error analyzing profile:', error);
    return NextResponse.json(
      { error: 'Failed to analyze profile' },
      { status: 500 }
    );
  }
}
