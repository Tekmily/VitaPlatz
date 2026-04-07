import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'black';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
  cut?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  cut = true,
  ...props 
}) => {
  const variants = {
    primary: 'bg-lime-primary text-black hover:bg-lime-dark font-black uppercase tracking-widest',
    secondary: 'bg-text-primary/10 dark:bg-text-primary/5 text-text-primary hover:bg-text-primary/20 font-black uppercase tracking-widest',
    outline: 'border-2 border-lime-primary text-lime-primary hover:bg-lime-primary hover:text-black font-black uppercase tracking-widest',
    ghost: 'hover:bg-text-primary/5 text-text-primary font-black uppercase tracking-widest',
    glass: 'glass border border-text-primary/10 hover:bg-text-primary/20 text-text-primary font-black uppercase tracking-widest',
    black: 'bg-black text-white hover:bg-gray-800 font-black uppercase tracking-widest cursor-pointer'
  };

  const sizes = {
    xs: 'px-2 py-1 text-[10px]',
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    icon: 'p-2'
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
        cut && (size === 'sm' ? 'cut-corner-sm' : 'cut-corner'),
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
};

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement> & { cut?: boolean }> = ({ 
  children, 
  className,
  cut = true,
  ...props
}) => (
  <div className={cn(
    'glass overflow-hidden',
    cut && 'cut-corner',
    className
  )} {...props}>
    {children}
  </div>
);

export const Avatar: React.FC<{ src: string; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; isLive?: boolean; hasStory?: boolean; className?: string; cut?: boolean }> = ({
  src, size = 'md', isLive, hasStory, className, cut = true
}) => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={cn('relative inline-block shrink-0', sizes[size], className)}>
      {hasStory && (
        <div className={cn("absolute inset-0 -m-1 story-ring p-[2px]", cut ? "cut-corner" : "rounded-full")}>
          <div className={cn("w-full h-full bg-bg-primary", cut ? "cut-corner" : "rounded-full")} />
        </div>
      )}
      <img 
        src={src} 
        alt="avatar" 
        className={cn(
          'w-full h-full object-cover relative z-10',
          cut ? 'cut-corner' : 'rounded-full'
        )}
        referrerPolicy="no-referrer"
      />
      {isLive && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 bg-red-500 text-[8px] font-bold px-1 rounded live-pulse">
          LIVE
        </div>
      )}
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'secondary' | 'outline' | 'danger'; className?: string }> = ({ 
  children, variant = 'primary', className 
}) => {
  const variants = {
    primary: 'bg-lime-primary text-black',
    secondary: 'bg-text-primary/10 dark:bg-text-primary/5 text-text-primary',
    outline: 'border border-black/10 dark:border-text-primary/20 text-text-primary/60',
    danger: 'bg-red-500 text-text-primary'
  };

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export const User: React.FC<{ name: string; username: string; avatar: string; size?: 'sm' | 'md' }> = ({
  name, username, avatar, size = 'md'
}) => (
  <div className="flex items-center gap-3">
    <Avatar src={avatar} size={size} />
    <div className="flex flex-col">
      <span className={cn("font-bold", size === 'sm' ? 'text-xs' : 'text-sm')}>{name}</span>
      <span className={cn("text-text-primary/40", size === 'sm' ? 'text-[10px]' : 'text-xs')}>@{username}</span>
    </div>
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input
    className={cn(
      'w-full bg-text-primary/5 px-4 py-3 text-text-primary outline-none focus:border-lime-primary transition-all cut-corner',
      className
    )}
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
    className={cn(
      'w-full bg-text-primary/5 border border-text-primary/10 px-4 py-3 text-text-primary outline-none focus:border-lime-primary transition-all cut-corner resize-none',
      className
    )}
    {...props}
  />
);
