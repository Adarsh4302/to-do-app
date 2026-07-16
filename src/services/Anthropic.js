/**
 * Service handler for Anthropic API generation tasks.
 * Production deployment should route this through a proxy server.
 */
export const generateAITasks = async (goal, userRole) => {
  const apiKey = process.env.REACT_APP_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error("Missing Anthropic configuration. Please check the environment setup.");
  }

  const systemInstructions = `
    You are an expert personal productivity assistant. Generate a highly tailored, actionable list of explicitly structured tasks designed for a user with the following context:
    - Persona/Role: ${userRole}
    - Primary Objective: ${goal}
    
    CRITICAL: You must reply ONLY with a raw, valid JSON object matching the exact schema below. Do not include markdown blocks, conversational preambles, or explanations. 
    
    Schema:
    {
      "tasks": [
        {
          "title": "Clear, direct actionable task description",
          "priority": "High" | "Medium" | "Low",
          "category": "Work" | "Personal" | "Study" | "Home"
        }
      ]
    }
    Generate between 3 to 6 logical items. Keep titles descriptive but short.
  `;

  try {
    const response = await fetch('[https://api.anthropic.com/v1/messages](https://api.anthropic.com/v1/messages)', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'dangerously-allow-browser': 'true' // Explicitly needed for parsing via client sandbox
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022', // Standard production identifier for programmatic workflows
        max_tokens: 1500,
        temperature: 0.7,
        system: systemInstructions,
        messages: [
          { role: 'user', content: `Please provide a list of structured items for my profile.` }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `HTTP Error ${response.status}`);
    }

    const data = await response.json();
    const rawText = data.content[0].text.trim();
    
    // Parse structural data safely
    const parsedData = JSON.parse(rawText);
    if (!parsedData.tasks || !Array.isArray(parsedData.tasks)) {
      throw new Error("Returned payload did not match the requested JSON layout.");
    }
    
    return parsedData.tasks;
  } catch (error) {
    console.error("AI Generation Subsystem Failure:", error);
    throw error;
  }
};