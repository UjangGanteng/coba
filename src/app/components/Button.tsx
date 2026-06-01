interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
}

export function Button({ children, variant = 'primary', onClick, className = '' }: ButtonProps) {
  const baseStyles = 'px-4 py-2 border-2 transition-colors cursor-pointer';

  const variantStyles = {
    primary: 'bg-gray-800 text-white border-gray-800 hover:bg-gray-700',
    secondary: 'bg-gray-200 text-gray-800 border-gray-800 hover:bg-gray-300',
    outline: 'bg-white text-gray-800 border-gray-800 hover:bg-gray-100'
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
