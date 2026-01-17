import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, FileText, BrainCircuit, Library, MessageSquare, LogOut, ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}
export function Sidebar({
  isOpen,
  setIsOpen
}: SidebarProps) {
  const location = useLocation();
  const {
    logout
  } = useAuth();
  const links = [{
    path: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard'
  }, {
    path: '/notes',
    icon: FileText,
    label: 'Notes'
  }, {
    path: '/quiz',
    icon: BrainCircuit,
    label: 'Quiz'
  }, {
    path: '/flashcards',
    icon: Library,
    label: 'Flashcards'
  }, {
    path: '/tutor',
    icon: MessageSquare,
    label: 'AI Tutor'
  }];
  return <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 0.5
      }} exit={{
        opacity: 0
      }} onClick={() => setIsOpen(false)} className="fixed inset-0 z-40 bg-black md:hidden" />}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside className={`fixed left-0 top-0 z-50 h-screen border-r border-neutral-800 bg-black transition-all duration-300 ease-in-out ${isOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex h-full flex-col justify-between p-4">
          <div>
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && 'justify-center w-full'}`}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black font-bold border border-white">
                  S
                </div>
                {isOpen && <motion.span initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} className="whitespace-nowrap font-semibold text-lg tracking-tight text-white">
                    StudyOS
                  </motion.span>}
              </div>
              {isOpen && <button onClick={() => setIsOpen(false)} className="hidden md:block rounded-full p-1 hover:bg-neutral-900 text-neutral-400 hover:text-white transition-colors">
                  <ChevronLeft size={16} />
                </button>}
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {links.map(link => {
              const isActive = location.pathname === link.path;
              return <NavLink key={link.path} to={link.path} className={`
                      flex items-center gap-3 rounded-lg px-3 py-3 transition-all duration-200
                      ${isActive ? 'bg-white text-black font-medium' : 'text-neutral-400 hover:bg-neutral-900 hover:text-white hover:border hover:border-neutral-800 border border-transparent'}
                      ${!isOpen && 'justify-center'}
                    `}>
                    <link.icon size={20} />
                    {isOpen && <motion.span initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} className="whitespace-nowrap text-sm">
                        {link.label}
                      </motion.span>}
                  </NavLink>;
            })}
            </nav>
          </div>

          {/* Footer Actions */}
          <div className="space-y-2 pt-4 border-t border-neutral-900">
            {!isOpen && <button onClick={() => setIsOpen(true)} className="flex w-full items-center justify-center rounded-lg p-3 text-neutral-400 hover:bg-neutral-900 hover:text-white md:flex hidden transition-colors">
                <ChevronRight size={20} />
              </button>}

            <NavLink to="/settings" className={`
                flex items-center gap-3 rounded-lg px-3 py-3 transition-all duration-200
                ${location.pathname === '/settings' ? 'bg-white text-black font-medium' : 'text-neutral-400 hover:bg-neutral-900 hover:text-white hover:border hover:border-neutral-800 border border-transparent'}
                ${!isOpen && 'justify-center'}
              `}>
              <Settings size={20} />
              {isOpen && <motion.span initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} className="whitespace-nowrap text-sm">
                  Settings
                </motion.span>}
            </NavLink>

            <button onClick={logout} className={`
                flex w-full items-center gap-3 rounded-lg px-3 py-3 text-neutral-400 hover:bg-neutral-900 hover:text-white hover:border hover:border-neutral-800 border border-transparent transition-all duration-200
                ${!isOpen && 'justify-center'}
              `}>
              <LogOut size={20} />
              {isOpen && <motion.span initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} className="whitespace-nowrap text-sm">
                  Sign Out
                </motion.span>}
            </button>
          </div>
        </div>
      </motion.aside>
    </>;
}