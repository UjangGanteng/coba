interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`border-2 border-gray-800 p-4 bg-white ${className}`}>
      <h3 className="mb-3 pb-2 border-b-2 border-gray-800">{title}</h3>
      {children}
    </div>
  );
}
