import React, { useState } from 'react';
import { motion } from 'framer-motion';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}
export function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  // Safety check for label
  const safeLabel = label || '';
  const inputId = id || (safeLabel ? safeLabel.toLowerCase().replace(/\s+/g, '-') : 'input');
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    setHasValue(!!e.target.value);
    props.onBlur?.(e);
  };
  return <div className={`relative pt-4 ${className}`}>
      <input id={inputId} className={`
          peer block w-full border-b bg-transparent py-2 text-sm text-white placeholder-transparent focus:outline-none transition-colors
          ${error ? 'border-white border-dashed' : isFocused ? 'border-white' : 'border-neutral-800'}
        `} placeholder={safeLabel} onFocus={() => setIsFocused(true)} onBlur={handleBlur} onChange={e => {
      setHasValue(!!e.target.value);
      props.onChange?.(e);
    }} {...props} />
      <label htmlFor={inputId} className={`
          absolute left-0 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform text-sm duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-4 peer-focus:scale-75
          ${error ? 'text-white' : 'text-neutral-500'}
          ${isFocused || hasValue ? 'text-white' : ''}
        `}>
        {safeLabel}
      </label>
      {error && <motion.span initial={{
      opacity: 0,
      y: -5
    }} animate={{
      opacity: 1,
      y: 0
    }} className="mt-1 block text-xs text-white font-medium">
          {error}
        </motion.span>}
    </div>;
}