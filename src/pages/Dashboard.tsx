import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BookOpen, BrainCircuit, Library, ArrowRight, TrendingUp, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { storage } from '../utils/storage';
export function Dashboard() {
  const {
    currentUser
  } = useAuth();
  const [stats, setStats] = useState({
    notes: 0,
    flashcards: 0,
    quizzes: 0,
    avgScore: 0
  });
  useEffect(() => {
    if (currentUser) {
      const notes = storage.notes.getAll(currentUser.id);
      const flashcards = storage.flashcards.getAll(currentUser.id);
      const quizzes = storage.quizzes.getAll(currentUser.id);
      const totalScore = quizzes.reduce((acc, q) => acc + q.score / q.totalQuestions * 100, 0);
      const avgScore = quizzes.length > 0 ? Math.round(totalScore / quizzes.length) : 0;
      setStats({
        notes: notes.length,
        flashcards: flashcards.length,
        quizzes: quizzes.length,
        avgScore
      });
    }
  }, [currentUser]);
  const statCards = [{
    label: 'Smart Notes',
    value: stats.notes.toString(),
    icon: BookOpen,
    desc: 'Documents'
  }, {
    label: 'Flashcard Sets',
    value: stats.flashcards.toString(),
    icon: Library,
    desc: 'Created'
  }, {
    label: 'Quizzes Taken',
    value: stats.quizzes.toString(),
    icon: BrainCircuit,
    desc: 'Assessments'
  }, {
    label: 'Average Score',
    value: `${stats.avgScore}%`,
    icon: Award,
    desc: 'Performance'
  }];
  return <Layout>
      <div className="space-y-12">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome back, {currentUser?.name?.split(' ')[0]}
          </h1>
          <p className="text-neutral-400 mt-2">
            Here's an overview of your learning progress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map(stat => <Card key={stat.label} className="p-6" hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-400">
                    {stat.label}
                  </p>
                  <h3 className="text-3xl font-bold text-white mt-2">
                    {stat.value}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">{stat.desc}</p>
                </div>
                <div className="p-2 border border-neutral-800 rounded-lg">
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </Card>)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Quick Actions</h2>
            <div className="grid gap-4">
              <Link to="/notes">
                <Card hover className="group p-4 flex items-center gap-4 border-neutral-800">
                  <div className="p-3 border border-neutral-800 rounded-lg group-hover:border-white transition-colors bg-black">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">
                      Summarize Notes
                    </h3>
                    <p className="text-sm text-neutral-500">
                      Upload documents or paste text
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors" />
                </Card>
              </Link>

              <Link to="/quiz">
                <Card hover className="group p-4 flex items-center gap-4 border-neutral-800">
                  <div className="p-3 border border-neutral-800 rounded-lg group-hover:border-white transition-colors bg-black">
                    <BrainCircuit className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Take a Quiz</h3>
                    <p className="text-sm text-neutral-500">
                      Test your knowledge on any topic
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors" />
                </Card>
              </Link>

              <Link to="/tutor">
                <Card hover className="group p-4 flex items-center gap-4 border-neutral-800">
                  <div className="p-3 border border-neutral-800 rounded-lg group-hover:border-white transition-colors bg-black">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Ask AI Tutor</h3>
                    <p className="text-sm text-neutral-500">
                      Get detailed explanations
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors" />
                </Card>
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Recent Activity</h2>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <Card className="p-6 h-[300px] flex items-center justify-center border-dashed border-neutral-800">
              <div className="text-center text-neutral-500">
                <Clock className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p>Activity tracking coming soon</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>;
}