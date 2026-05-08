import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { jobTitle, skills, targetRole } = await request.json();

    if (!jobTitle || !skills || !targetRole) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = `You are a LinkedIn profile optimization expert. Generate 5 compelling LinkedIn headline variations for the following profile:

Job Title: ${jobTitle}
Top Skills: ${skills}
Target Role: ${targetRole}

Requirements:
- Each headline must be 220 characters or less
- Optimize for ATS (Applicant Tracking Systems) and recruiter searches
- Include relevant keywords from the skills and target role
- Make them attention-grabbing and professional
- Show value proposition clearly
- Use different formats/styles for variety

Return ONLY a JSON array of 5 headline strings, nothing else. Format:
["headline 1", "headline 2", "headline 3", "headline 4", "headline 5"]`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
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
    let headlines: string[];
    try {
      // Remove any markdown code blocks if present
      let jsonText = content.text.trim();
      if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json?\n?/g, '').replace(/```\n?$/g, '');
      }

      headlines = JSON.parse(jsonText);

      // Validate it's an array
      if (!Array.isArray(headlines)) {
        throw new Error('Response is not an array');
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      console.error('Raw response:', content.text);
      throw new Error('Failed to parse AI response as valid JSON');
    }

    return NextResponse.json({ headlines });
  } catch (error) {
    console.error('Error generating headlines:', error);
    return NextResponse.json(
      { error: 'Failed to generate headlines' },
      { status: 500 }
    );
  }
}
