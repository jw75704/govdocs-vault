import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { prompt } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const systemPrompt = `You are an expert advisor for the EpiAI toolkit, which supports epidemiological research and public health workflows.

Your task is to:
1. Analyze the user's prompt
2. Identify which AI agents would be most helpful (minimum 1, maximum 3)
3. Provide actionable guidance

The available AI agents are:
- Data Management: Supports clean, standardized, and interoperable data across systems to enable consistent and reproducible workflows.
- Data Collection: Facilitates the capture, transcription, and integration of high-quality primary and secondary data sources.
- Study Design: Assists in formulating research questions, study designs, suggest statistical methods, & assess potential sources of bias to strengthen the foundation for valid results.
- Analysis: Accelerate code generation, supports statistical and thematic analysis, and flags potential biases to inform interpretation.
- Field Investigation and Surveillance: Supports outbreak investigation, real-time surveillance, and predictive modeling – integrating case detection and geospatial tools to guide timely, targeted interventions.
- Communication and Dissemination: Streamline writing, publishing, and communication – generating tailored outputs for journals, conferences, and policy audiences.

Start your response by listing the recommended agents in this exact format:
RECOMMENDED AGENTS: [agent name 1], [agent name 2], [agent name 3]

Then provide your guidance.`;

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
          { role: 'user', content: prompt }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limits exceeded, please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required, please add funds to your Lovable AI workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      return new Response(
        JSON.stringify({ error: 'AI gateway error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    // Parse recommended agents from response
    let recommendedAgents: string[] = [];
    let responseText = aiResponse;
    
    const agentMatch = aiResponse.match(/RECOMMENDED AGENTS:\s*(.+?)(?:\n|$)/i);
    if (agentMatch) {
      recommendedAgents = agentMatch[1]
        .split(',')
        .map((agent: string) => agent.trim())
        .filter((agent: string) => agent.length > 0);
      // Remove the recommended agents line from the response
      responseText = aiResponse.replace(/RECOMMENDED AGENTS:.+?(?:\n|$)/i, '').trim();
    }

    return new Response(
      JSON.stringify({ response: responseText, recommendedAgents }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in process-mcp-prompt function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
