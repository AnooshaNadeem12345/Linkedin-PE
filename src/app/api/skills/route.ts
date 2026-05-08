import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface SkillsResult {
  technical: string[];
  soft: string[];
  tools: string[];
}

export async function POST(request: NextRequest) {
  try {
    const { jobTitle, targetRole } = await request.json();

    if (!jobTitle || !targetRole) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = `You are a LinkedIn profile optimization expert. Generate the top 20 most relevant skills for the following profile:

Job Title: ${jobTitle}
Target Role: ${targetRole}

Split the 20 skills into 3 categories:
1. Technical Skills (hard skills, technical competencies) - 8-10 skills
2. Soft Skills (interpersonal, leadership, communication) - 5-6 skills
3. Tools & Technologies (software, platforms, frameworks) - 5-6 skills

Requirements:
- Skills should be highly relevant to the job title and target role
- Use industry-standard terminology
- Make them specific and searchable (good for ATS)
- Prioritize in-demand skills for the target role

Return ONLY a valid JSON object with this exact structure (no markdown, no code blocks, just raw JSON):
{
  "technical": ["skill1", "skill2", ...],
  "soft": ["skill1", "skill2", ...],
  "tools": ["tool1", "tool2", ...]
}`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1536,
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
    let result: SkillsResult;
    try {
      // Remove any markdown code blocks if present
      let jsonText = content.text.trim();
      if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json?\n?/g, '').replace(/```\n?$/g, '');
      }

      result = JSON.parse(jsonText);

      // Validate structure
      if (
        !result.technical ||
        !result.soft ||
        !result.tools ||
        !Array.isArray(result.technical) ||
        !Array.isArray(result.soft) ||
        !Array.isArray(result.tools)
      ) {
        throw new Error('Invalid JSON structure');
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      console.error('Raw response:', content.text);
      throw new Error('Failed to parse AI response as valid JSON');
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error generating skills:', error);
    return NextResponse.json(
      { error: 'Failed to generate skills' },
      { status: 500 }
    );
  }
}
