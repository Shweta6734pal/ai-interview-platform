// const OpenAI = require("openai");

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// async function evaluateAnswer(question, answer) {
//   const response = await client.chat.completions.create({
//     model: "gpt-4o-mini",
//     messages: [
//       {
//         role: "system",
//         content: "You are an interviewer. Give a score from 0 to 10 and short feedback."
//       },
//       {
//         role: "user",
//         content: `Question: ${question}\nAnswer: ${answer}`
//       }
//     ],
//     temperature: 0.3
//   });

//   return response.choices[0].message.content;
// }

// module.exports = { evaluateAnswer };
async function evaluateAnswer(question, answer) {
  // simulate delay like real API
  await new Promise(resolve => setTimeout(resolve, 500));

  const score = Math.floor(Math.random() * 10) + 1;

  let feedback = "";

  if (score > 7) {
    feedback = "Strong answer, well explained.";
  } else if (score > 4) {
    feedback = "Decent answer, but can be improved.";
  } else {
    feedback = "Weak answer, needs more clarity and depth.";
  }

  return {
    score,
    feedback
  };
}

module.exports = { evaluateAnswer };