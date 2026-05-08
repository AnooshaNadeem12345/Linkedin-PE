interface CardProps {
  children: React.ReactNode;
  className?: string;
  borderAccent?: boolean;
}

export default function Card({ children, className = '', borderAccent = false }: CardProps) {
  return (
    <div
      className={`
        bg-white dark:bg-gray-800 rounded-lg shadow-md p-6
        ${borderAccent ? 'border-l-4 border-[#f0b429]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
