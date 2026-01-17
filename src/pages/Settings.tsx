import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Bell, Moon, Sun, Save } from 'lucide-react';
export function Settings() {
  const {
    currentUser,
    updateUser
  } = useAuth();
  const [name, setName] = useState(currentUser?.name || '');
  const [email] = useState(currentUser?.email || '');
  const [notifications, setNotifications] = useState(currentUser?.preferences?.notifications ?? true);
  const [theme, setTheme] = useState<'light' | 'dark'>(currentUser?.preferences?.theme || 'light');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      updateUser({
        name,
        preferences: {
          notifications,
          theme
        }
      });
      setMessage({
        type: 'success',
        text: 'Settings saved successfully'
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Failed to save settings'
      });
    } finally {
      setIsSaving(false);
    }
  };
  return <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Settings
          </h1>
          <p className="text-neutral-400 mt-2">
            Manage your account preferences and profile.
          </p>
        </div>

        {message && <div className={`p-4 rounded-lg border ${message.type === 'success' ? 'border-white text-white' : 'border-white border-dashed text-white'}`}>
            {message.text}
          </div>}

        <div className="grid gap-6">
          {/* Profile Section */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 border border-neutral-800 rounded-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                Profile Information
              </h2>
            </div>

            <div className="space-y-4 max-w-md">
              <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
              <Input label="Email Address" value={email} disabled type="email" className="opacity-50 cursor-not-allowed" />
              <p className="text-xs text-neutral-500 flex items-center gap-1">
                <Mail className="w-3 h-3" />
                Email cannot be changed
              </p>
            </div>
          </Card>

          {/* Preferences Section */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 border border-neutral-800 rounded-lg">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white">Preferences</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-white">
                    Email Notifications
                  </h3>
                  <p className="text-sm text-neutral-500">
                    Receive updates about your learning progress
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={notifications} onChange={e => setNotifications(e.target.checked)} />
                  <div className="w-11 h-6 bg-neutral-900 border border-neutral-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
                </label>
              </div>

              <div className="border-t border-neutral-900 pt-6">
                <h3 className="font-medium text-white mb-4">Appearance</h3>
                <div className="flex gap-4">
                  <button onClick={() => setTheme('light')} className={`flex-1 p-4 rounded-lg border flex flex-col items-center gap-2 transition-all ${theme === 'light' ? 'border-white bg-white text-black' : 'border-neutral-800 hover:border-neutral-600 text-neutral-400'}`}>
                    <Sun className="w-6 h-6" />
                    <span className="font-medium">Light Mode</span>
                  </button>
                  <button onClick={() => setTheme('dark')} className={`flex-1 p-4 rounded-lg border flex flex-col items-center gap-2 transition-all ${theme === 'dark' ? 'border-white bg-white text-black' : 'border-neutral-800 hover:border-neutral-600 text-neutral-400'}`}>
                    <Moon className="w-6 h-6" />
                    <span className="font-medium">Dark Mode</span>
                  </button>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button size="lg" onClick={handleSave} disabled={isSaving} className="min-w-[150px]">
              {isSaving ? <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Saving...
                </span> : <span className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Changes
                </span>}
            </Button>
          </div>
        </div>
      </div>
    </Layout>;
}