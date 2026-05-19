import OpenAI from 'openai';

// @desc    Analyze complaint using AI
// @route   POST /api/ai/analyze
// @access  Private
export const analyzeComplaint = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      // Fallback rule-based logic
      return res.json(fallbackAnalysis(title, description));
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
    });

    const prompt = `
      Analyze the following complaint:
      Title: ${title}
      Description: ${description}

      Provide a JSON response with exactly these fields:
      1. priority: Either "High", "Medium", or "Low"
      2. department: The most suitable department (e.g., "Water Department", "Electricity Department", "Sanitation Department", "Road Maintenance", "Public Safety", "General")
      3. summary: A short, one-sentence summary of the issue.
      4. response: A brief, empathetic automated response to the user acknowledging the issue.
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'openai/gpt-3.5-turbo',
      response_format: { type: 'json_object' },
    });

    const aiResult = JSON.parse(completion.choices[0].message.content);
    
    res.json(aiResult);
  } catch (error) {
    console.error('AI Analysis Error:', error);
    // If API fails, use fallback
    res.json(fallbackAnalysis(req.body.title, req.body.description));
  }
};

const fallbackAnalysis = (title, description) => {
  const text = (title + ' ' + description).toLowerCase();
  
  let priority = 'Medium';
  let department = 'General';
  
  // Rule-based priority
  if (text.includes('urgent') || text.includes('emergency') || text.includes('danger') || text.includes('fire')) {
    priority = 'High';
  } else if (text.includes('minor') || text.includes('inquiry')) {
    priority = 'Low';
  }

  // Rule-based department
  if (text.includes('water') || text.includes('leak') || text.includes('pipe')) {
    department = 'Water Department';
  } else if (text.includes('electricity') || text.includes('power') || text.includes('outage') || text.includes('wire')) {
    department = 'Electricity Department';
  } else if (text.includes('garbage') || text.includes('trash') || text.includes('sanitation')) {
    department = 'Sanitation Department';
  } else if (text.includes('road') || text.includes('pothole') || text.includes('street')) {
    department = 'Road Maintenance';
  } else if (text.includes('police') || text.includes('crime') || text.includes('safety')) {
    department = 'Public Safety';
  }

  return {
    priority,
    department,
    summary: `Complaint regarding ${department.toLowerCase()} automatically summarized.`,
    response: `Thank you for your report. We have assigned this to the ${department} and will address it with ${priority} priority.`,
  };
};
