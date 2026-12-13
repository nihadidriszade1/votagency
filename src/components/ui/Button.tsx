import type { ReactNode, ComponentPropsWithoutRef } from 'react';

type ButtonBaseProps = {
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps & {
  as?: 'button';
} & ComponentPropsWithoutRef<'button'>;

type ButtonAsAnchor = ButtonBaseProps & {
  as: 'a';
} & ComponentPropsWithoutRef<'a'>;

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  as = 'button',
  ...props
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full active:scale-95 transition-all duration-200 cursor-pointer text-center';
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3.5 text-sm sm:text-base',
    lg: 'px-8 py-4.5 text-base sm:text-lg',
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-mor to-glow-end text-white hover:brightness-110 shadow-[0_0_30px_-8px_rgba(99,102,241,0.7)]',
    secondary: 'bg-white hover:bg-neutral-200 text-black',
    outline: 'border border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.07] hover:border-white/25',
    glass: 'glass-effect text-white hover:bg-white/10 hover:border-white/20',
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (as === 'a') {
    const anchorProps = props as ComponentPropsWithoutRef<'a'>;
    return (
      <a className={combinedClasses} data-btn={variant} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ComponentPropsWithoutRef<'button'>;
  return (
    <button className={combinedClasses} data-btn={variant} {...buttonProps}>
      {children}
    </button>
  );
}
