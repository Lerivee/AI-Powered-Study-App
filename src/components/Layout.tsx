import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({
  children
}: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  return <div className="min-h-screen bg-black text-white flex">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <main className={`
          flex-1 transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'}
        `}>
        <div className="p-4 md:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-neutral-400 hover:text-white">
            <Menu size={24} />
          </button>
        </div>

        <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.4
        }}>
            {children}
          </motion.div>
        </div>
      </main>
    </div>;
}