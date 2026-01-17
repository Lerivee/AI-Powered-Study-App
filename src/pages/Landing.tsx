import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Zap, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
export function Landing() {
  return <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-neutral-900 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 bg-white rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xs">S</span>
            </div>
            <span className="font-semibold tracking-tight">StudyOS</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/auth" className="text-sm text-neutral-400 hover:text-white transition-colors">
              Log in
            </Link>
            <Link to="/auth">
              <Button size="sm" variant="primary">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }}>
            <span className="inline-block px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/50 text-xs text-neutral-400 mb-8">
              v2.0 Now Available
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
              Study smarter.
              <br />
              <span className="text-neutral-500">Not harder.</span>
            </h1>
            <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              The AI-powered workspace for students who value focus. Summarize
              notes, generate quizzes, and master subjects in a distraction-free
              environment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth">
                <Button size="lg" className="group">
                  Start Studying
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{
          icon: Brain,
          title: 'AI Summaries',
          desc: 'Turn messy lecture notes into clear, concise summaries instantly.'
        }, {
          icon: Zap,
          title: 'Smart Quizzes',
          desc: 'Generate practice questions from your content to test your knowledge.'
        }, {
          icon: Shield,
          title: 'Focus Mode',
          desc: 'A distraction-free interface designed to keep you in the flow state.'
        }].map((feature, i) => <motion.div key={i} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: i * 0.1
        }} className="p-8 rounded-2xl border border-neutral-900 bg-neutral-950/50 hover:border-neutral-800 transition-colors">
              <feature.icon className="h-8 w-8 text-white mb-6" />
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{feature.desc}</p>
            </motion.div>)}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-900 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-neutral-500">
          <p>© 2024 StudyOS. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>;
}