import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Plus, Sparkles, RotateCw, Trash2, Save, Library } from 'lucide-react';
import { mockAI } from '../utils/mockAI';
import { useAuth } from '../contexts/AuthContext';
import { storage, FlashcardSet } from '../utils/storage';
interface Flashcard {
  front: string;
  back: string;
}
export function Flashcards() {
  const {
    currentUser
  } = useAuth();
  const [mode, setMode] = useState<'list' | 'create' | 'study'>('list');
  const [topic, setTopic] = useState('');
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedSets, setSavedSets] = useState<FlashcardSet[]>(currentUser ? storage.flashcards.getAll(currentUser.id) : []);
  const [manualFront, setManualFront] = useState('');
  const [manualBack, setManualBack] = useState('');
  const [generateCount, setGenerateCount] = useState(5);
  const handleGenerateAI = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    try {
      const generated = await mockAI.generateFlashcards(topic, generateCount);
      setCards([...cards, ...generated]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };
  const addManualCard = () => {
    if (manualFront.trim() && manualBack.trim()) {
      setCards([...cards, {
        front: manualFront,
        back: manualBack
      }]);
      setManualFront('');
      setManualBack('');
    }
  };
  const saveSet = () => {
    if (!currentUser || !topic.trim() || cards.length === 0) return;
    const newSet = storage.flashcards.create({
      userId: currentUser.id,
      topic,
      cards
    });
    setSavedSets([...savedSets, newSet]);
    setMode('list');
    setCards([]);
    setTopic('');
  };
  const deleteSet = (id: string) => {
    storage.flashcards.delete(id);
    setSavedSets(savedSets.filter(s => s.id !== id));
  };
  const startStudy = (set: FlashcardSet) => {
    setCards(set.cards);
    setTopic(set.topic);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setMode('study');
  };
  if (mode === 'study') {
    return <Layout>
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="flex justify-between items-center">
            <Button variant="secondary" onClick={() => setMode('list')}>
              Back to List
            </Button>
            <span className="text-neutral-500 font-medium font-mono">
              {currentCardIndex + 1} / {cards.length}
            </span>
          </div>

          <div className="perspective-1000 h-96 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
            <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
              {/* Front */}
              <Card className="absolute w-full h-full backface-hidden flex items-center justify-center p-12 text-center border-white">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-6">
                    Question
                  </h3>
                  <p className="text-3xl font-bold text-white">
                    {cards[currentCardIndex].front}
                  </p>
                </div>
                <div className="absolute bottom-6 text-neutral-500 text-xs flex items-center gap-2">
                  <RotateCw className="w-3 h-3" /> Click to flip
                </div>
              </Card>

              {/* Back */}
              <Card className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center p-12 text-center bg-white border-white">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-6">
                    Answer
                  </h3>
                  <p className="text-2xl font-medium text-black">
                    {cards[currentCardIndex].back}
                  </p>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-between gap-4">
            <Button variant="secondary" onClick={() => {
            setCurrentCardIndex(Math.max(0, currentCardIndex - 1));
            setIsFlipped(false);
          }} disabled={currentCardIndex === 0}>
              Previous
            </Button>
            <Button onClick={() => {
            if (currentCardIndex < cards.length - 1) {
              setCurrentCardIndex(currentCardIndex + 1);
              setIsFlipped(false);
            } else {
              setMode('list');
            }
          }}>
              {currentCardIndex === cards.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </Layout>;
  }
  if (mode === 'create') {
    return <Layout>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">
              Create Flashcard Set
            </h1>
            <Button variant="secondary" onClick={() => setMode('list')}>
              Cancel
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="font-semibold text-white mb-4">Set Details</h2>
                <Input label="Topic Name" placeholder="e.g., Biology 101" value={topic} onChange={e => setTopic(e.target.value)} />
              </Card>

              <Card className="p-6">
                <h2 className="font-semibold text-white mb-4">
                  Generate with AI
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-2">
                      Number of Cards
                    </label>
                    <div className="flex gap-2">
                      {[5, 10, 15].map(num => <button key={num} onClick={() => setGenerateCount(num)} className={`px-3 py-1 rounded border ${generateCount === num ? 'bg-white border-white text-black' : 'border-neutral-800 text-neutral-400 hover:border-neutral-600'}`}>
                          {num}
                        </button>)}
                    </div>
                  </div>
                  <Button className="w-full" onClick={handleGenerateAI} disabled={!topic.trim() || isGenerating}>
                    {isGenerating ? <Sparkles className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                    Generate Cards
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="font-semibold text-white mb-4">Add Manually</h2>
                <div className="space-y-4">
                  <Input label="Question (Front)" value={manualFront} onChange={e => setManualFront(e.target.value)} />
                  <Input label="Answer (Back)" value={manualBack} onChange={e => setManualBack(e.target.value)} />
                  <Button variant="secondary" className="w-full" onClick={addManualCard}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Card
                  </Button>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold text-white">
                  Cards ({cards.length})
                </h2>
                <Button onClick={saveSet} disabled={cards.length === 0 || !topic.trim()}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Set
                </Button>
              </div>

              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {cards.length === 0 ? <div className="text-center py-12 text-neutral-500 border border-dashed border-neutral-800 rounded-xl">
                    No cards added yet
                  </div> : cards.map((card, idx) => <Card key={idx} className="p-4 relative group border-neutral-800">
                      <button onClick={() => setCards(cards.filter((_, i) => i !== idx))} className="absolute top-2 right-2 text-neutral-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="mb-2">
                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                          Q:
                        </span>
                        <p className="text-white font-medium">{card.front}</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                          A:
                        </span>
                        <p className="text-neutral-400">{card.back}</p>
                      </div>
                    </Card>)}
              </div>
            </div>
          </div>
        </div>
      </Layout>;
  }
  return <Layout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Flashcards
            </h1>
            <p className="text-neutral-400 mt-2">
              Create and study flashcard sets.
            </p>
          </div>
          <Button onClick={() => {
          setMode('create');
          setCards([]);
          setTopic('');
        }}>
            <Plus className="w-4 h-4 mr-2" />
            Create New Set
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedSets.length === 0 ? <div className="col-span-full text-center py-12 bg-black rounded-xl border border-dashed border-neutral-800">
              <Library className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white">
                No flashcard sets yet
              </h3>
              <p className="text-neutral-500 mb-6">
                Create your first set to start studying
              </p>
              <Button onClick={() => setMode('create')}>Create Set</Button>
            </div> : savedSets.map(set => <Card key={set.id} className="p-6" hover>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 border border-neutral-800 rounded-lg">
                    <Library className="w-6 h-6 text-white" />
                  </div>
                  <button onClick={() => deleteSet(set.id)} className="text-neutral-500 hover:text-white transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {set.topic}
                </h3>
                <p className="text-neutral-400 mb-6">
                  {set.cards.length} cards
                </p>
                <Button className="w-full" onClick={() => startStudy(set)}>
                  Study Now
                </Button>
              </Card>)}
        </div>
      </div>
    </Layout>;
}