import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

const KEYWORDS = new Set([
  'int', 'void', 'return', 'for', 'while', 'if', 'else', 'class', 'struct', 'public', 'private',
  'const', 'let', 'var', 'function', 'async', 'await', 'def', 'import', 'from', 'SELECT',
  'FROM', 'WHERE', 'GROUP', 'BY', 'HAVING', 'ORDER', 'JOIN', 'ON', 'INSERT', 'INTO', 'VALUES',
  'CREATE', 'TABLE', 'INDEX', 'true', 'false', 'null', 'nullptr', 'None', 'cout', 'endl',
  'System', 'print', 'console', 'log', 'setTimeout', 'Promise', 'virtual', 'override', 'new',
  'delete', 'try', 'catch', 'finally', 'throw',
]);

function highlightLine(line: string): React.ReactNode[] {
  const tokens = line.split(/(\s+|[()[\]{}.,;:+\-*/=<>!&|]+|"[^"]*"|'[^']*')/g);
  return tokens.map((tok, idx) => {
    if (!tok) return null;
    if (
      (tok.startsWith('"') && tok.endsWith('"')) ||
      (tok.startsWith("'") && tok.endsWith("'"))
    ) {
      return (
        <span key={idx} className="text-emerald-400">
          {tok}
        </span>
      );
    }
    if (/^(\/\/|#|--)/.test(tok.trim())) {
      return (
        <span key={idx} className="text-slate-500 italic">
          {tok}
        </span>
      );
    }
    if (/^\d+(\.\d+)?$/.test(tok)) {
      return (
        <span key={idx} className="text-amber-300">
          {tok}
        </span>
      );
    }
    if (KEYWORDS.has(tok)) {
      return (
        <span key={idx} className="text-sky-400 font-medium">
          {tok}
        </span>
      );
    }
    return <span key={idx}>{tok}</span>;
  });
}

export function CodeBlock({ code, language = 'code' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-3 rounded-lg overflow-hidden border border-slate-800 bg-[#0A1120] text-slate-100">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800 bg-[#0F182B] text-xs text-slate-400">
        <span className="font-mono uppercase tracking-wider">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i}>
                <td className="select-none pr-4 text-right text-slate-600 tabular-nums w-8 align-top">
                  {i + 1}
                </td>
                <td className="whitespace-pre text-slate-100">{highlightLine(line)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
