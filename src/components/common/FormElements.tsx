import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input
    className={cn('input-base', className)}
    {...props}
  />
);

export const PasswordInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => {
  const [show, setShow] = React.useState(false);
  return (
    <div className="relative w-full">
      <Input type={show ? 'text' : 'password'} className={className} {...props} />
      <button 
        type="button"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-primary/40 hover:text-text-primary"
        onClick={() => setShow(!show)}
      >
        {show ? '👁️' : '👁️‍🗨️'}
      </button>
    </div>
  );
};

export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => (
  <textarea
    className={cn('textarea-base', className)}
    {...props}
  />
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ className, children, ...props }) => (
  <div className="relative w-full">
    <select className={cn('select-base', className)} {...props}>
      {children}
    </select>
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
      <ChevronDown size={16} />
    </div>
  </div>
);

export const Toggle: React.FC<{ checked: boolean; onChange: () => void; className?: string }> = ({ checked, onChange, className }) => (
  <button 
    onClick={onChange}
    className={cn(
      "toggle-base",
      checked ? "bg-lime-primary" : "bg-text-primary/20",
      className
    )}
  >
    <div className={cn(
      "toggle-thumb",
      checked ? "translate-x-6.5" : "translate-x-0.5"
    )} />
  </button>
);

export const Badge: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'black'; className?: string; style?: React.CSSProperties }> = ({ 
  children, variant = 'primary', className, style 
}) => {
  const variants = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    outline: 'badge-outline',
    danger: 'badge-danger',
    black: 'badge-black'
  };

  return (
    <span className={cn(
      'badge-base',
      variants[variant],
      className
    )} style={style}>
      {children}
    </span>
  );
};
