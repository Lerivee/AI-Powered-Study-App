import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { GraduationCap, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { storage } from '../utils/storage';
export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError('');
  };
  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError('All fields are required');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!isLogin) {
      if (!formData.name) {
        setError('Name is required');
        return false;
      }
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return false;
      }
    }
    return true;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setError('');
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (isLogin) {
        const user = storage.users.getByEmail(formData.email);
        if (user && user.password === formData.password) {
          login(user);
          navigate('/dashboard');
        } else {
          setError('Invalid email or password');
        }
      } else {
        const existingUser = storage.users.getByEmail(formData.email);
        if (existingUser) {
          setError('Email already registered');
        } else {
          const newUser = storage.users.create({
            name: formData.name,
            email: formData.email,
            password: formData.password
          });
          login(newUser);
          navigate('/dashboard');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 border border-white rounded-xl flex items-center justify-center mx-auto mb-4 bg-black">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            {isLogin ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="text-neutral-400 mt-2 text-sm">
            {isLogin ? 'Enter your credentials to access your workspace' : 'Start your journey to better grades'}
          </p>
        </div>

        <Card className="p-8 border-neutral-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-3 border border-white border-dashed text-white text-sm rounded-lg text-center">
                {error}
              </div>}

            {!isLogin && <Input label="Full Name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} />}

            <Input label="Email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} />

            <Input label="Password" name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} />

            {!isLogin && <Input label="Confirm Password" name="confirmPassword" type="password" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} />}

            <Button className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span className="flex items-center gap-2">
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </span>}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-neutral-500">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({
                name: '',
                email: '',
                password: '',
                confirmPassword: ''
              });
            }} className="text-white font-medium hover:underline decoration-white underline-offset-4">
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>;
}