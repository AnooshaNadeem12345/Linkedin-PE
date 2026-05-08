import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { currentRole, yearsExperience, achievements, targetIndustry } = await request.json();

    if (!currentRole || !yearsExperience || !achievements || !targetIndustry) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = `You are a LinkedIn profile optimization expert specializing in writing compelling About sections.

Generate a professional LinkedIn About section with these details:
- Current Role: ${currentRole}
- Years of Experience: ${yearsExperience}
- Top Achievements: ${achievements}
- Target Industry: ${targetIndustry}

Requirements:
- Write in first person
- Exactly 3 paragraphs
- Under 2000 characters total
- Keyword-rich for ATS optimization (include industry-relevant keywords)
- Professional yet personable tone
- Paragraph 1: Hook with current role and expertise
- Paragraph 2: Key achievements and value proposition
- Paragraph 3: Future goals and clear call-to-action (CTA)
- End with an invitation to connect or collaborate

Return ONLY the about section text, no additional formatting or explanations.`;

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

    return NextResponse.json({ aboutText: content.text.trim() });
  } catch (error) {
    console.error('Error generating about section:', error);
    return NextResponse.json(
      { error: 'Failed to generate about section' },
      { status: 500 }
    );
  }
}
