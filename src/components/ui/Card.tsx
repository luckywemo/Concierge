import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'glass-darker' | 'outline' | 'none';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverEffect?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'glass', padding = 'md', hoverEffect, children, ...props }, ref) => {
    const baseStyles = 'rounded-3xl border transition-all duration-300';
    
    const variants = {
      default: 'bg-muted/50 border-border',
      glass: 'bg-white/[0.03] backdrop-blur-xl border-white/10',
      'glass-darker': 'bg-black/40 backdrop-blur-2xl border-white/10',
      outline: 'bg-transparent border-white/10',
      none: 'bg-transparent border-transparent',
    };

    const paddings = {
      none: 'p-0',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    const hoverClass = hoverEffect ? 'hover:scale-[1.01] hover:-translate-y-1 hover:border-white/20' : '';

    const combinedClassName = `${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverClass} ${className || ''}`;

    return (
      <div ref={ref} className={combinedClassName} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
