'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  onCopy?: () => void;
}

export default function CopyButton({
  text,
  label = 'Copy',
  className = '',
  onCopy
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied to clipboard!');
      onCopy?.();

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        px-4 py-2 rounded-lg font-medium transition-colors
        ${copied
          ? 'bg-green-500 text-white'
          : 'bg-[#f0b429] text-[#0a192f] hover:bg-[#d9a024] dark:bg-[#f0b429] dark:text-[#0a192f]'
        }
        ${className}
      `}
    >
      {copied ? '✓ Copied!' : label}
    </button>
  );
}
