import React, { useEffect, useState, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { mockAI } from '../utils/mockAI';
import { useAuth } from '../contexts/AuthContext';
import { storage, ChatMessage } from '../utils/storage';
export function Tutor() {
  const {
    currentUser
  } = useAuth();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (currentUser) {
      const savedChat = storage.chats.get(currentUser.id);
      if (savedChat) {
        setMessages(savedChat.messages);
      } else {
        setMessages([{
          id: 'welcome',
          role: 'assistant',
          content: "Hello. I'm your AI Tutor. What would you like to learn about today?",
          timestamp: new Date().toISOString()
        }]);
      }
    }
  }, [currentUser]);
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !currentUser) return;
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);
    try {
      const response = await mockAI.answerQuestion(userMessage.content);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString()
      };
      const finalMessages = [...newMessages, aiMessage];
      setMessages(finalMessages);
      storage.chats.save(currentUser.id, finalMessages);
    } catch (error) {
      console.error('Failed to get answer', error);
    } finally {
      setIsTyping(false);
    }
  };
  return <Layout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            AI Tutor
          </h1>
          <p className="text-neutral-400 mt-2">
            Ask questions and get detailed explanations.
          </p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden bg-black border-neutral-800">
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {messages.map(message => <div key={message.id} className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${message.role === 'user' ? 'bg-white text-black border-white' : 'bg-black text-white border-neutral-700'}`}>
                  {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`max-w-[80%] p-4 rounded-2xl ${message.role === 'user' ? 'bg-white text-black rounded-tr-none' : 'bg-neutral-900 text-neutral-200 border border-neutral-800 rounded-tl-none'}`}>
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {message.content}
                    </p>
                  </div>
                  <span className={`text-xs mt-2 block ${message.role === 'user' ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    {new Date(message.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
                  </span>
                </div>
              </div>)}
            {isTyping && <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-black border border-neutral-700 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{
                  animationDelay: '0ms'
                }} />
                    <div className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{
                  animationDelay: '150ms'
                }} />
                    <div className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{
                  animationDelay: '300ms'
                }} />
                  </div>
                </div>
              </div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-neutral-800 bg-black">
            <form onSubmit={handleSend} className="flex gap-4">
              <Input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask a question about any topic..." className="flex-1" disabled={isTyping} />
              <Button type="submit" disabled={!input.trim() || isTyping}>
                {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </Layout>;
}