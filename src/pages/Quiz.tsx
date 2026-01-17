import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { BrainCircuit, CheckCircle, XCircle, Trophy, ArrowRight, RefreshCw } from 'lucide-react';
import { mockAI } from '../utils/mockAI';
import { useAuth } from '../contexts/AuthContext';
import { storage } from '../utils/storage';
interface Question {
  question: string;
  options: string[];
  correct: number;
}
export function Quiz() {
  const {
    currentUser
  } = useAuth();
  const [topic, setTopic] = useState('');
  const [questionCount, setQuestionCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setIsGenerating(true);
    try {
      const generatedQuestions = await mockAI.generateQuiz(topic, questionCount);
      setQuestions(generatedQuestions);
      setCurrentQuestion(0);
      setScore(0);
      setShowResults(false);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } catch (error) {
      console.error('Failed to generate quiz', error);
    } finally {
      setIsGenerating(false);
    }
  };
  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };
  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
      if (currentUser) {
        storage.quizzes.create({
          userId: currentUser.id,
          topic,
          score,
          totalQuestions: questions.length
        });
      }
    }
  };
  const resetQuiz = () => {
    setQuestions([]);
    setTopic('');
    setQuestionCount(5);
    setShowResults(false);
  };
  if (questions.length === 0) {
    return <Layout>
        <div className="max-w-2xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Quiz Generator
            </h1>
            <p className="text-neutral-400 mt-2">
              Test your knowledge on any subject with AI-generated quizzes.
            </p>
          </div>

          <Card className="p-8">
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-4">
                <Input label="What topic do you want to be quizzed on?" placeholder="e.g., Photosynthesis, World War II, Calculus..." value={topic} onChange={e => setTopic(e.target.value)} />

                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-2">
                    Number of Questions
                  </label>
                  <div className="grid grid-cols-4 gap-4">
                    {[5, 10, 15, 20].map(count => <button key={count} type="button" onClick={() => setQuestionCount(count)} className={`py-2 px-4 rounded-lg border transition-all ${questionCount === count ? 'border-white bg-white text-black font-medium' : 'border-neutral-800 hover:border-neutral-600 text-neutral-400'}`}>
                        {count}
                      </button>)}
                  </div>
                </div>
              </div>

              <Button className="w-full" size="lg" disabled={!topic.trim() || isGenerating}>
                {isGenerating ? <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Generating Quiz...
                  </span> : <span className="flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5" />
                    Start Quiz
                  </span>}
              </Button>
            </form>
          </Card>
        </div>
      </Layout>;
  }
  if (showResults) {
    const percentage = Math.round(score / questions.length * 100);
    return <Layout>
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <Card className="p-12 border-white">
            <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-3xl font-bold text-white mb-2">
              Quiz Complete
            </h2>
            <p className="text-neutral-400 mb-8">
              You scored {score} out of {questions.length}
            </p>

            <div className="text-5xl font-bold text-white mb-8">
              {percentage}%
            </div>

            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={resetQuiz}>
                Try Another Topic
              </Button>
              <Button onClick={() => {
              setQuestions([]);
              handleGenerate({
                preventDefault: () => {}
              } as any);
            }}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Retry Same Quiz
              </Button>
            </div>
          </Card>
        </div>
      </Layout>;
  }
  const question = questions[currentQuestion];
  return <Layout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">{topic}</h2>
            <p className="text-neutral-500">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <div className="text-white font-medium border border-neutral-800 px-3 py-1 rounded-full">
            Score: {score}
          </div>
        </div>

        <div className="w-full bg-neutral-900 rounded-full h-1">
          <div className="bg-white h-1 rounded-full transition-all duration-300" style={{
          width: `${(currentQuestion + 1) / questions.length * 100}%`
        }} />
        </div>

        <Card className="p-8">
          <h3 className="text-xl font-medium text-white mb-8 leading-relaxed">
            {question.question}
          </h3>

          <div className="space-y-4">
            {question.options.map((option, index) => {
            let stateStyles = 'border-neutral-800 hover:border-neutral-600';
            if (isAnswered) {
              if (index === question.correct) {
                stateStyles = 'border-white bg-white text-black font-medium';
              } else if (index === selectedAnswer) {
                stateStyles = 'border-white border-dashed opacity-50';
              } else {
                stateStyles = 'border-neutral-900 opacity-30';
              }
            } else if (selectedAnswer === index) {
              stateStyles = 'border-white';
            }
            return <button key={index} onClick={() => handleAnswer(index)} disabled={isAnswered} className={`w-full p-4 text-left rounded-xl border transition-all flex items-center justify-between ${stateStyles}`}>
                  <span>{option}</span>
                  {isAnswered && index === question.correct && <CheckCircle className="w-5 h-5 text-black" />}
                  {isAnswered && index === selectedAnswer && index !== question.correct && <XCircle className="w-5 h-5 text-white" />}
                </button>;
          })}
          </div>

          {isAnswered && <div className="mt-8 flex justify-end">
              <Button onClick={handleNext} size="lg">
                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>}
        </Card>
      </div>
    </Layout>;
}