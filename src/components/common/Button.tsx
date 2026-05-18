import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'black' | 'warning';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
  cut?: boolean;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  cut = true,
  loading = false,
  children,
  ...props 
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
    glass: 'btn-glass',
    black: 'btn-black',
    warning: 'btn-warning'
  };

  const sizes = {
    xs: 'px-2 py-1 text-[10px]',
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    icon: 'p-2'
  };

  return (
    <motion.button
      whileTap={loading ? {} : { scale: 0.96 }}
      whileHover={loading ? {} : { scale: 1.02, y: -1 }}
      disabled={loading || props.disabled}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={cn(
        'btn-base shadow-sm hover:shadow-md flex items-center justify-center gap-2',
        cut ? 'cut-corner-sm' : 'rounded-default',
        variants[variant],
        sizes[size],
        loading && 'opacity-70 cursor-not-allowed',
        className
      )}
      {...(props as any)}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span className="opacity-70">Bekleyin...</span>
        </>
      ) : children}
    </motion.button>
  );
};
