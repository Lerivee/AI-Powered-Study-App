import React, { useState, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FileText, Upload, Sparkles, Copy, Trash2 } from 'lucide-react';
import { mockAI } from '../utils/mockAI';
import { useAuth } from '../contexts/AuthContext';
import { storage, Note } from '../utils/storage';
export function Notes() {
  const {
    currentUser
  } = useAuth();
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [savedNotes, setSavedNotes] = useState<Note[]>(currentUser ? storage.notes.getAll(currentUser.id) : []);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ['text/plain', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.txt')) {
      setError('Please upload a .txt, .pdf, or .docx file');
      return;
    }
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = e => {
        const text = e.target?.result as string;
        setContent(text);
        setError('');
      };
      reader.readAsText(file);
    } else {
      setError('');
      setContent(`[Mock extracted content from ${file.name}]\n\nThis is a simulated extraction...`);
    }
  };
  const handleSummarize = async () => {
    if (!content.trim()) {
      setError('Please enter some text or upload a file');
      return;
    }
    const lines = content.split('\n').filter(line => line.trim().length > 0);
    if (lines.length < 10) {
      setError('Please provide at least 10 lines of text for a meaningful summary.');
      return;
    }
    setError('');
    setIsGenerating(true);
    try {
      const result = await mockAI.summarizeNotes(content);
      setSummary(result);
      if (currentUser) {
        const newNote = storage.notes.create({
          userId: currentUser.id,
          title: `Note ${new Date().toLocaleDateString()}`,
          content: content,
          summary: result
        });
        setSavedNotes([newNote, ...savedNotes]);
      }
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };
  const handleDelete = (id: string) => {
    storage.notes.delete(id);
    setSavedNotes(savedNotes.filter(n => n.id !== id));
  };
  return <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Smart Notes
          </h1>
          <p className="text-neutral-400 mt-2">
            Upload documents or paste text to get AI-powered summaries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-white">Input Text</h2>
                <div className="flex gap-2">
                  <input type="file" ref={fileInputRef} className="hidden" accept=".txt,.pdf,.docx" onChange={handleFileUpload} />
                  <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload File
                  </Button>
                </div>
              </div>

              <textarea className="w-full h-96 p-4 bg-black border border-neutral-800 rounded-lg focus:border-white focus:outline-none resize-none font-mono text-sm text-white placeholder-neutral-600" placeholder="Paste your notes here or upload a file (minimum 10 lines)..." value={content} onChange={e => {
              setContent(e.target.value);
              setError('');
            }} />

              {error && <p className="text-white text-sm mt-2 border-l-2 border-white pl-2">
                  {error}
                </p>}

              <div className="mt-4">
                <Button className="w-full" onClick={handleSummarize} disabled={isGenerating}>
                  {isGenerating ? <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Summarizing...
                    </> : <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Summarize Notes
                    </>}
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            {summary ? <Card className="p-6 border-white h-full">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-semibold text-white">AI Summary</h2>
                  <Button variant="secondary" size="sm" onClick={() => navigator.clipboard.writeText(summary)}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="whitespace-pre-wrap text-neutral-300 leading-relaxed">
                    {summary}
                  </p>
                </div>
              </Card> : <div className="h-full flex flex-col items-center justify-center text-neutral-600 border border-dashed border-neutral-800 rounded-xl p-12">
                <FileText className="w-16 h-16 mb-4 opacity-20" />
                <p>Summary will appear here</p>
              </div>}
          </div>
        </div>

        {savedNotes.length > 0 && <div className="mt-12">
            <h2 className="text-xl font-bold text-white mb-6">
              Recent Summaries
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedNotes.map(note => <Card key={note.id} className="p-6 flex flex-col" hover>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 border border-neutral-800 rounded-lg">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <button onClick={() => handleDelete(note.id)} className="text-neutral-500 hover:text-white transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="font-semibold text-white mb-2 line-clamp-1">
                    {note.title}
                  </h3>
                  <p className="text-sm text-neutral-400 line-clamp-3 mb-4 flex-1">
                    {note.summary}
                  </p>
                  <div className="text-xs text-neutral-600 mt-auto pt-4 border-t border-neutral-900">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </div>
                </Card>)}
            </div>
          </div>}
      </div>
    </Layout>;
}