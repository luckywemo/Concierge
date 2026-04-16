import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'destructive' | 'outline';
  size?: 'sm' | 'md';
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', size = 'sm', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center rounded-full font-black uppercase tracking-widest leading-none border transition-all';
    
    const variants = {
      default: 'bg-white/10 text-white/60 border-transparent',
      primary: 'bg-primary/10 text-primary border-primary/20',
      success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      warning: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
      destructive: 'bg-destructive/10 text-destructive border-destructive/20',
      outline: 'bg-transparent border-white/10 text-white/40',
    };

    const sizes = {
      sm: 'px-2 py-1 text-[8px]',
      md: 'px-3 py-1.5 text-[10px]',
    };

    const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`;

    return (
      <div ref={ref} className={combinedClassName} {...props}>
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
