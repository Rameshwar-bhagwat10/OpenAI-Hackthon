type LoaderSize = 'sm' | 'md' | 'lg';
type LoaderVariant = 'inline' | 'fullpage';

interface LoaderProps {
  size?: LoaderSize;
  variant?: LoaderVariant;
  text?: string;
  className?: string;
}

const sizeStyles: Record<LoaderSize, string> = {
  sm: 'w-5 h-5 border-2',
  md: 'w-8 h-8 border-3',
  lg: 'w-12 h-12 border-4',
};

export default function Loader({
  size = 'md',
  variant = 'inline',
  text,
  className = '',
}: LoaderProps) {
  const spinner = (
    <div
      className={`
        rounded-full
        border-primary/30
        border-t-primary
        animate-spin
        ${sizeStyles[size]}
        ${className}
      `}
    />
  );

  if (variant === 'fullpage') {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-main/80 backdrop-blur-sm">
        {spinner}
        {text && (
          <p className="mt-4 text-text-muted font-medium">{text}</p>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2">
      {spinner}
      {text && <span className="text-text-muted text-sm">{text}</span>}
    </div>
  );
}
