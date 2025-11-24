import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AssessmentData {
  title: string;
  category: string;
  description: string;
  organization?: string;
  investmentAmount?: string;
  roi?: string;
  timeline?: string;
  dataTypes?: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const assessmentData: AssessmentData = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('Analyzing policy assessment:', assessmentData.title);

    const systemPrompt = `You are a federal data policy expert. Analyze the provided policy assessment information and identify:
1. Relevant federal data policies and regulations that apply
2. Compliance requirements and considerations
3. Suggested next steps for implementation

Focus on actual federal regulations like FISMA, Privacy Act, FOIA, OMB circulars, and relevant agency-specific policies.

IMPORTANT: When mentioning specific policies, regulations, or guidance documents:
- Include the official URL where they can be accessed (e.g., from USA.gov, govinfo.gov, specific agency websites, or official policy repositories)
- Format links as: [Policy Name](URL)
- Tag each policy with its type using square brackets at the start: [Regulation], [Guidance], [OMB Circular], [Executive Order], [Policy], or [Standard]
- Example: [Regulation] [FISMA (Federal Information Security Management Act)](https://www.govinfo.gov/...)

Available policy type tags:
- [Regulation] - Federal regulations and laws
- [Guidance] - Official guidance documents and memoranda
- [OMB Circular] - OMB circulars and directives
- [Executive Order] - Presidential executive orders
- [Policy] - Agency-specific policies
- [Standard] - Technical standards and frameworks`;

    const userPrompt = `Analyze this policy assessment:

Title: ${assessmentData.title}
Category: ${assessmentData.category}
Description: ${assessmentData.description}
${assessmentData.organization ? `Organization: ${assessmentData.organization}` : ''}
${assessmentData.investmentAmount ? `Investment Amount: ${assessmentData.investmentAmount}` : ''}
${assessmentData.roi ? `ROI: ${assessmentData.roi}` : ''}
${assessmentData.timeline ? `Timeline: ${assessmentData.timeline}` : ''}
${assessmentData.dataTypes ? `Data Types: ${assessmentData.dataTypes}` : ''}

Provide a structured analysis with:
1. A list of 5-8 relevant federal data policies and regulations (with policy type tags, brief descriptions, and official URLs in markdown link format)
2. Key compliance considerations
3. 4-6 specific next steps for implementation

Include official URLs for each policy/regulation mentioned using markdown link format: [Policy Name](URL)
Prefix each policy with its type tag: [Regulation], [Guidance], [OMB Circular], [Executive Order], [Policy], or [Standard]`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. Please add credits to your workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const analysis = data.choices[0].message.content;

    console.log('Analysis completed successfully');

    return new Response(
      JSON.stringify({ analysis }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in analyze-policy-assessment:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
