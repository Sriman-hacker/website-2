import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { copyToClipboard } from '../../lib/utils';

export function CopyButton({ text, label = 'Copy', className = 'btn-ivory-outline' }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      style={{ minHeight: 38, padding: '0 14px', fontSize: '0.875rem' }}
      onClick={async () => {
        const ok = await copyToClipboard(text);
        setCopied(ok);
        window.setTimeout(() => setCopied(false), 1800);
      }}
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  );
}
