import { cn } from '../lib/utils';

interface CTAButtonProps {
  variant: 'primary' | 'secondary';
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function CTAButton({ 
  variant, 
  onClick, 
  children, 
  className = '', 
  disabled = false 
}: CTAButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'cta-button',
        variant === 'primary' ? 'cta-button-primary' : 'cta-button-secondary',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  );
}
