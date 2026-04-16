import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.15em] ml-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-foreground 
            placeholder:text-white/20 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 
            focus:outline-none transition-all duration-200 hover:bg-white/[0.07]
            ${error ? 'border-destructive/50 focus:border-destructive' : ''}
            ${className || ''}
          `}
          {...props}
        />
        {error && <p className="text-xs text-destructive mt-1 ml-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
