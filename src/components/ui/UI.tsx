// © Yusuf Tekmil - All Rights Reserved
/**
 * PURPOSE:
 * Uygulama genelinde tekrar tekrar kullanılan temel UI bileşenlerini (Button, Card, Avatar, Input vb.) barındırır.
 * 
 * WHY:
 * Tasarım tutarlılığını sağlamak, Tailwind sınıflarını merkezi bir yerde yönetmek ve
 * kod tekrarını önlemek için gereklidir.
 * 
 * HOW:
 * - `cn` (classnames) utility fonksiyonu kullanılarak varsayılan ve dışarıdan gelen sınıflar birleştirilir.
 * - Çoğu bileşen `cut-corner` (kesik köşe) veya `rounded` gibi tasarımsal varyasyonları destekler.
 * 
 * CONTEXT:
 * Neredeyse tüm sayfa ve bileşenlerde temel yapı taşı olarak kullanılır.
 */
import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'black' | 'warning';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
  cut?: boolean;
}

/**
 * PURPOSE:
 * Özelleştirilebilir buton bileşeni.
 * 
 * HOW:
 * `variant` ve `size` proplarına göre farklı Tailwind sınıfları uygular.
 */
export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  cut = true,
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
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02, y: -1 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={cn(
        'btn-base shadow-sm hover:shadow-md',
        cut ? 'cut-corner-sm' : 'rounded-default',
        variants[variant],
        sizes[size],
        className
      )}
      {...(props as any)}
    />
  );
};

/**
 * PURPOSE:
 * İçerikleri gruplamak için kullanılan temel kart bileşeni.
 */
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement> & { cut?: boolean }> = ({ 
  children, 
  className,
  cut = true,
  ...props
}) => (
  <div className={cn(
    'card-base overflow-hidden',
    'contain-layout contain-style', // Optimization for browser paint/layout isolation
    cut ? 'cut-corner-sm' : 'rounded-default',
    className
  )} {...props}>
    {children}
  </div>
);

/**
 * PURPOSE:
 * Kullanıcı profil fotoğraflarını göstermek için kullanılan bileşen.
 * 
 * HOW:
 * `isLive` (canlı yayın) ve `hasStory` (hikaye) proplarına göre etrafında
 * renkli halkalar veya etiketler gösterir.
 */
import { PresenceStatus } from '@/types';
import { PRESENCE_CONFIG } from '@/constants';

export const Avatar: React.FC<{ src: string; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; isLive?: boolean; hasStory?: boolean; className?: string; cut?: boolean; roleEmoji?: string; roleName?: string; style?: React.CSSProperties; presence?: PresenceStatus; loading?: "lazy" | "eager" }> = ({
  src, size = 'md', isLive, hasStory, className, cut = true, roleEmoji, roleName, style, presence, loading = "lazy"
}) => {
  const sizes = {
    xs: 'w-9 h-9',
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const presenceConfig = presence ? PRESENCE_CONFIG[presence] : null;

  return (
    <div className={cn('relative inline-block shrink-0 bg-transparent border-none group', sizes[size], className)} style={style}>
      {hasStory && (
        <div className={cn("absolute inset-0 -m-1 story-ring p-[2px]", cut ? "cut-corner-sm" : "rounded-full")}>
          <div className={cn("w-full h-full bg-transparent", cut ? "cut-corner-sm" : "rounded-full")} />
        </div>
      )}
      <img 
        src={src} 
        alt="avatar" 
        loading={loading}
        className={cn(
          'avatar-base bg-transparent border-none',
          cut ? 'cut-corner-sm' : 'rounded-full'
        )}
        referrerPolicy="no-referrer"
      />
      {presenceConfig && (
        <div 
          className={cn(
            "absolute -top-1 -right-1 z-20 w-4 h-4 rounded-full border-2 border-bg-primary flex items-center justify-center shadow-lg group/presence",
            presenceConfig.animationClass
          )}
          style={{ backgroundColor: presenceConfig.color }}
          title={presenceConfig.label}
        >
          {presenceConfig.emoji && (
            <span className="text-[8px] leading-none">{presenceConfig.emoji}</span>
          )}
          
          <div className="absolute top-full mb-1 right-0 opacity-0 group-hover/presence:opacity-100 transition-opacity whitespace-nowrap bg-black/90 text-white text-[10px] font-bold px-2 py-1 rounded pointer-events-none z-50">
            {presenceConfig.label}
          </div>
        </div>
      )}
      {isLive && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 bg-red-500 text-[8px] font-bold px-1 rounded live-pulse">
          LIVE
        </div>
      )}
      {roleEmoji && !presenceConfig && (
        <div 
          className="absolute -bottom-1 -right-1 z-20 bg-bg-card border border-primary/30 w-5 h-5 rounded-full flex items-center justify-center shadow-lg"
          title={roleName}
        >
          <span className="text-[10px] leading-none">{roleEmoji}</span>
        </div>
      )}
    </div>
  );
};

/**
 * PURPOSE:
 * Küçük etiketler (Badge) oluşturmak için kullanılır.
 * 
 * WHY:
 * Kullanıcı rollerini, bildirim sayılarını veya durumları (örn. "Yeni", "Canlı")
 * vurgulamak için kullanılır.
 */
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

/**
 * PURPOSE:
 * Kullanıcı avatarı, adı ve kullanıcı adını yan yana gösteren hazır bir bileşen.
 */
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

/**
 * PURPOSE:
 * Özelleştirilmiş temel metin giriş (input) bileşeni.
 */
export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input
    className={cn('input-base', className)}
    {...props}
  />
);

/**
 * PURPOSE:
 * Şifre girişleri için göz (göster/gizle) ikonuna sahip özel input bileşeni.
 */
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

/**
 * PURPOSE:
 * Özelleştirilmiş çok satırlı metin giriş (textarea) bileşeni.
 */
export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => (
  <textarea
    className={cn('textarea-base', className)}
    {...props}
  />
);

/**
 * PURPOSE:
 * Özelleştirilmiş seçim (select) menüsü bileşeni.
 * Sağ tarafında özel bir ok ikonu (ChevronDown) barındırır.
 */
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

export const Skeleton: React.FC<{ className?: string; variant?: 'rect' | 'circle' | 'text' }> = ({ 
  className, 
  variant = 'rect' 
}) => {
  return (
    <div 
      className={cn(
        "skeleton-box",
        variant === 'circle' ? 'cut-corner-sm' : 'cut-corner-sm', // Circle is forbidden in the bento standard
        variant === 'text' ? 'h-4 w-full' : '',
        className
      )}
    />
  );
};

export const GridSkeleton: React.FC<{ items?: number; columns?: string }> = ({ 
  items = 6, 
  columns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" 
}) => {
  return (
    <div className={cn("grid gap-4 p-4", columns)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="logo-style-card h-64 w-full flex flex-col gap-4">
          <Skeleton className="h-40 w-full" />
          <div className="space-y-2">
             <Skeleton className="h-4 w-[75%]" variant="text" />
             <Skeleton className="h-3 w-[50%]" variant="text" />
          </div>
        </div>
      ))}
    </div>
  );
};

export type LoaderType = 'video' | 'photo' | 'text' | 'feed' | 'map' | 'spinner' | 'reels';

export const ContentLoader: React.FC<{ type?: LoaderType; className?: string }> = ({ type = 'spinner', className }) => {
  if (type === 'video') {
    return (
      <div className={cn("flex items-center justify-center gap-2", className)}>
        <div className="video-loader-card" style={{ animationDelay: '0s' }} />
        <div className="video-loader-card" style={{ animationDelay: '0.2s', transform: 'scale(1.1)' }} />
        <div className="video-loader-card" style={{ animationDelay: '0.4s' }} />
      </div>
    );
  }

  if (type === 'photo' || type === 'map') {
    return (
      <div className={cn("w-full h-full min-h-[200px] skeleton-box flex items-center justify-center", className)}>
        <span className="text-text-primary/20 font-black tracking-widest uppercase text-xs">Yükleniyor...</span>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className={cn("w-full flex flex-col gap-2 p-2", className)}>
        <Skeleton variant="text" className="w-[80%]" />
        <Skeleton variant="text" className="w-[60%]" />
        <Skeleton variant="text" className="w-[90%]" />
      </div>
    );
  }

  if (type === 'feed' || type === 'reels') {
    return (
      <div className={cn("w-full flex flex-col gap-3", className)}>
        <div className="flex items-center gap-3 w-full">
          <Skeleton className="w-10 h-10 shrink-0" />
          <div className="flex flex-col gap-1 w-full">
            <Skeleton variant="text" className="w-[40%]" />
            <Skeleton variant="text" className="w-[20%]" />
          </div>
        </div>
        <Skeleton className="w-full aspect-[4/5]" />
      </div>
    );
  }

  // Fallback / standard inline spinner if nothing else
  return (
    <div className={cn("flex items-center justify-center gap-1", className)}>
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 h-2 bg-text-primary/40 cut-corner-sm" />
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-2 h-2 bg-text-primary/60 cut-corner-sm" />
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-2 h-2 bg-text-primary/80 cut-corner-sm" />
    </div>
  );
};
