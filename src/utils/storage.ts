import { v4 as uuidv4 } from 'uuid';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // In a real app, this would be hashed
  createdAt: string;
  preferences?: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}
export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  summary: string;
  createdAt: string;
}
export interface FlashcardSet {
  id: string;
  userId: string;
  topic: string;
  cards: {
    front: string;
    back: string;
  }[];
  createdAt: string;
}
export interface QuizResult {
  id: string;
  userId: string;
  topic: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
}
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

// Storage Keys
const KEYS = {
  USERS: 'lp_users',
  CURRENT_USER_ID: 'lp_current_user_id',
  NOTES: 'lp_notes',
  FLASHCARDS: 'lp_flashcards',
  QUIZZES: 'lp_quizzes',
  CHATS: 'lp_chats'
};

// Helper to get data
const get = <T,>(key: string): T[] => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch (error) {
    console.error(`Error reading ${key} from storage`, error);
    return [];
  }
};

// Helper to save data
const set = <T,>(key: string, data: T[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to storage`, error);
  }
};

// User Methods
export const storage = {
  users: {
    getAll: () => get<User>(KEYS.USERS),
    getById: (id: string) => get<User>(KEYS.USERS).find(u => u.id === id),
    getByEmail: (email: string) => get<User>(KEYS.USERS).find(u => u.email === email),
    create: (user: Omit<User, 'id' | 'createdAt'>) => {
      const users = get<User>(KEYS.USERS);
      const newUser = {
        ...user,
        id: uuidv4(),
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      set(KEYS.USERS, users);
      return newUser;
    },
    update: (id: string, updates: Partial<User>) => {
      const users = get<User>(KEYS.USERS);
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) {
        users[index] = {
          ...users[index],
          ...updates
        };
        set(KEYS.USERS, users);
        return users[index];
      }
      return null;
    }
  },
  auth: {
    getCurrentUserId: () => localStorage.getItem(KEYS.CURRENT_USER_ID),
    setCurrentUserId: (id: string) => localStorage.setItem(KEYS.CURRENT_USER_ID, id),
    clearSession: () => localStorage.removeItem(KEYS.CURRENT_USER_ID)
  },
  notes: {
    getAll: (userId: string) => get<Note>(KEYS.NOTES).filter(n => n.userId === userId),
    create: (note: Omit<Note, 'id' | 'createdAt'>) => {
      const notes = get<Note>(KEYS.NOTES);
      const newNote = {
        ...note,
        id: uuidv4(),
        createdAt: new Date().toISOString()
      };
      notes.push(newNote);
      set(KEYS.NOTES, notes);
      return newNote;
    },
    delete: (id: string) => {
      const notes = get<Note>(KEYS.NOTES).filter(n => n.id !== id);
      set(KEYS.NOTES, notes);
    }
  },
  flashcards: {
    getAll: (userId: string) => get<FlashcardSet>(KEYS.FLASHCARDS).filter(f => f.userId === userId),
    create: (setDetails: Omit<FlashcardSet, 'id' | 'createdAt'>) => {
      const sets = get<FlashcardSet>(KEYS.FLASHCARDS);
      const newSet = {
        ...setDetails,
        id: uuidv4(),
        createdAt: new Date().toISOString()
      };
      sets.push(newSet);
      set(KEYS.FLASHCARDS, sets);
      return newSet;
    },
    delete: (id: string) => {
      const sets = get<FlashcardSet>(KEYS.FLASHCARDS).filter(f => f.id !== id);
      set(KEYS.FLASHCARDS, sets);
    }
  },
  quizzes: {
    getAll: (userId: string) => get<QuizResult>(KEYS.QUIZZES).filter(q => q.userId === userId),
    create: (result: Omit<QuizResult, 'id' | 'createdAt'>) => {
      const results = get<QuizResult>(KEYS.QUIZZES);
      const newResult = {
        ...result,
        id: uuidv4(),
        createdAt: new Date().toISOString()
      };
      results.push(newResult);
      set(KEYS.QUIZZES, results);
      return newResult;
    }
  },
  chats: {
    get: (userId: string) => {
      const chats = get<ChatSession>(KEYS.CHATS);
      return chats.find(c => c.userId === userId) || null;
    },
    save: (userId: string, messages: ChatMessage[]) => {
      const chats = get<ChatSession>(KEYS.CHATS);
      const index = chats.findIndex(c => c.userId === userId);
      if (index !== -1) {
        chats[index] = {
          ...chats[index],
          messages,
          updatedAt: new Date().toISOString()
        };
      } else {
        chats.push({
          id: uuidv4(),
          userId,
          messages,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      }
      set(KEYS.CHATS, chats);
    }
  }
};