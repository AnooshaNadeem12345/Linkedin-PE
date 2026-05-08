import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { jobTitle, companyName, duration, currentDescription, targetRole } = await request.json();

    if (!jobTitle || !companyName || !duration || !currentDescription || !targetRole) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = `You are a LinkedIn profile optimization expert specializing in writing compelling work experience descriptions.

Optimize this work experience for LinkedIn:
- Job Title: ${jobTitle}
- Company: ${companyName}
- Duration: ${duration}
- Current Description: ${currentDescription}
- Target Role: ${targetRole}

Requirements:
- Generate exactly 5 bullet points
- Start each bullet with a strong action verb (Led, Built, Drove, Scaled, Reduced, Implemented, Architected, etc.)
- Include quantified achievements with metrics (if the original has numbers, use them; if not, add realistic placeholder metrics like "30%", "50+ users", "$2M", etc.)
- Highlight leadership, collaboration, cross-functional work, and ownership
- Optimize for ATS keyword matching based on the target role
- Each bullet must be under 120 characters
- Make them impactful and results-oriented
- Use present tense for current roles, past tense for previous roles

Return ONLY a valid JSON array of 5 bullet point strings (no markdown, no code blocks, just raw JSON):
["bullet 1", "bullet 2", "bullet 3", "bullet 4", "bullet 5"]`;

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
    let bullets: string[];
    try {
      // Remove any markdown code blocks if present
      let jsonText = content.text.trim();
      if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json?\n?/g, '').replace(/```\n?$/g, '');
      }

      bullets = JSON.parse(jsonText);

      // Validate it's an array of strings
      if (!Array.isArray(bullets) || bullets.length !== 5) {
        throw new Error('Response is not an array of 5 bullets');
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      console.error('Raw response:', content.text);
      throw new Error('Failed to parse AI response as valid JSON');
    }

    return NextResponse.json({ bullets });
  } catch (error) {
    console.error('Error optimizing experience:', error);
    return NextResponse.json(
      { error: 'Failed to optimize experience' },
      { status: 500 }
    );
  }
}
