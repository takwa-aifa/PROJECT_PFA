const axios = require("axios");

async function suggestEmployee(task, employees) {
  try {

    let prompt = `
Suggest the best employee for this task.

Task:
Title: ${task.title}
Required skill: ${task.requiredSkill}

Employees:
`;

    employees.forEach((e, index) => {
      prompt += `
${index + 1}) ${e.name}
Skills: ${e.skills.join(", ")}
Experience: ${e.experience} years
Availability: ${e.availability}
`;
    });

    prompt += `
Return only the employee name.
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt: prompt,
        stream: false
      }
    );

    return response.data.response;

  } catch (error) {
    console.error(error);
    return "No suggestion available";
  }
}

module.exports = {
  suggestEmployee
};