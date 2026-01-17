// Mock AI Service

export const mockAI = {
  summarizeNotes: async (text: string): Promise<string> => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Simple extraction of sentences to mimic summary
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const summaryPoints = sentences.slice(0, Math.min(5, sentences.length)).map(s => `- ${s.trim()}`);
        resolve(`Here is a summary of your notes:\n\n${summaryPoints.join('\n')}\n\nKey Takeaway: The text primarily discusses ${sentences[0]?.split(' ').slice(0, 5).join(' ')}...`);
      }, 1500);
    });
  },
  generateQuiz: async (topic: string, count: number): Promise<{
    question: string;
    options: string[];
    correct: number;
  }[]> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const questions = Array.from({
          length: count
        }).map((_, i) => ({
          question: `Question ${i + 1} about ${topic}: What is a key characteristic of ${topic}?`,
          options: [`It is related to ${topic} basics`, `It is the opposite of ${topic}`, `It has nothing to do with ${topic}`, `None of the above`],
          correct: 0
        }));
        resolve(questions);
      }, 2000);
    });
  },
  generateFlashcards: async (topic: string, count: number): Promise<{
    front: string;
    back: string;
  }[]> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const cards = Array.from({
          length: count
        }).map((_, i) => ({
          front: `What is key concept #${i + 1} of ${topic}?`,
          back: `The answer involves the fundamental principles of ${topic} and how it applies to concept #${i + 1}.`
        }));
        resolve(cards);
      }, 1500);
    });
  },
  answerQuestion: async (question: string): Promise<string> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const responses = [`That's an excellent question about "${question}". To understand this, we need to look at the fundamental principles. First, consider the context. Usually, this implies a direct correlation between the inputs and the expected outputs.\n\nFurthermore, experts often argue that the nuance lies in the details. If you look closely at the subject matter, you'll find that there are multiple layers of complexity that interact with each other. \n\nIn conclusion, the answer is multifaceted, but primarily revolves around the core concept you asked about.`, `Regarding "${question}", here is a detailed breakdown:\n\n1. **Concept**: This is the main idea.\n2. **Application**: How it works in practice.\n3. **Implication**: What this means for the broader system.\n\nI hope this clarifies the specific mechanics you were wondering about!`, `I can certainly help with "${question}".\n\nHistorically, this topic has been debated, but the consensus is that it serves a vital function. When we analyze the components, we see a clear pattern emerging. This pattern dictates how the system behaves under various conditions.\n\nLet me know if you need me to elaborate on any specific part of this explanation.`];

        // Pick a random response template but customize slightly
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        resolve(randomResponse);
      }, 1200);
    });
  }
};