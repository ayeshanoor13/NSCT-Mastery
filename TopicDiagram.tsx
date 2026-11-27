import React from 'react';
import type { TopicStudyContent } from '../types/nsct';

export function TopicDiagram({ type }: { type?: TopicStudyContent['diagramType'] }) {
  if (!type) return null;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0A1222] p-4 sm:p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
        Conceptual Architecture Diagram
      </p>

      {type === 'flowchart' && (
        <svg viewBox="0 0 640 150" className="w-full h-auto max-h-44">
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#3B82F6" />
            </marker>
          </defs>
          <ellipse cx="75" cy="75" rx="52" ry="26" fill="#1D4ED8" fillOpacity="0.14" stroke="#3B82F6" strokeWidth="1.8" />
          <text x="75" y="79" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-medium">Start / Input</text>
          <line x1="127" y1="75" x2="170" y2="75" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arr)" />
          <polygon points="245,35 320,75 245,115 170,75" fill="#F59E0B" fillOpacity="0.14" stroke="#D97706" strokeWidth="1.8" />
          <text x="245" y="79" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-medium">Condition?</text>
          <line x1="320" y1="75" x2="375" y2="75" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arr)" />
          <text x="346" y="67" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px]">Yes</text>
          <rect x="378" y="49" width="110" height="52" rx="6" fill="#10B981" fillOpacity="0.14" stroke="#10B981" strokeWidth="1.8" />
          <text x="433" y="79" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-medium">Process Step</text>
          <line x1="488" y1="75" x2="530" y2="75" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arr)" />
          <ellipse cx="582" cy="75" rx="48" ry="26" fill="#1D4ED8" fillOpacity="0.14" stroke="#3B82F6" strokeWidth="1.8" />
          <text x="582" y="79" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-medium">Output / End</text>
        </svg>
      )}

      {type === 'osi' && (
        <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 text-center text-xs">
          {[
            ['L7 Application', 'HTTP, DNS, SMTP'],
            ['L6 Presentation', 'TLS, Encoding'],
            ['L5 Session', 'RPC, Sessions'],
            ['L4 Transport', 'TCP, UDP'],
            ['L3 Network', 'IP, ICMP, Router'],
            ['L2 Data Link', 'MAC, Switch'],
            ['L1 Physical', 'Bits, Fiber/Hub'],
          ].map(([layer, proto]) => (
            <div
              key={layer}
              className="rounded-lg border border-blue-200 dark:border-blue-900/60 bg-white dark:bg-[#0F1A2E] p-2.5"
            >
              <div className="font-semibold text-blue-700 dark:text-blue-400">{layer}</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">{proto}</div>
            </div>
          ))}
        </div>
      )}

      {type === 'tree' && (
        <svg viewBox="0 0 460 170" className="w-full h-auto max-h-48">
          <line x1="230" y1="32" x2="140" y2="85" stroke="#64748B" strokeWidth="1.8" />
          <line x1="230" y1="32" x2="320" y2="85" stroke="#64748B" strokeWidth="1.8" />
          <line x1="140" y1="85" x2="85" y2="140" stroke="#64748B" strokeWidth="1.8" />
          <line x1="140" y1="85" x2="195" y2="140" stroke="#64748B" strokeWidth="1.8" />
          <line x1="320" y1="85" x2="270" y2="140" stroke="#64748B" strokeWidth="1.8" />
          <line x1="320" y1="85" x2="375" y2="140" stroke="#64748B" strokeWidth="1.8" />
          {[
            [230, 32, '50'],
            [140, 85, '30'],
            [320, 85, '70'],
            [85, 140, '20'],
            [195, 140, '40'],
            [270, 140, '60'],
            [375, 140, '80'],
          ].map(([cx, cy, lbl]) => (
            <g key={String(lbl)}>
              <circle cx={Number(cx)} cy={Number(cy)} r="18" fill="#1D4ED8" />
              <text x={Number(cx)} y={Number(cy) + 4} textAnchor="middle" className="fill-white text-[12px] font-mono font-semibold">
                {lbl}
              </text>
            </g>
          ))}
        </svg>
      )}

      {type === 'acid' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            ['Atomicity', 'All operations commit or all rollback together'],
            ['Consistency', 'Constraints & invariants hold before and after'],
            ['Isolation', 'Concurrent txns execute without dirty interference'],
            ['Durability', 'Committed WAL writes survive power failure'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] p-3">
              <div className="font-semibold text-blue-700 dark:text-blue-400">{title}</div>
              <div className="text-slate-600 dark:text-slate-400 mt-1">{desc}</div>
            </div>
          ))}
        </div>
      )}

      {type === 'process_states' && (
        <svg viewBox="0 0 640 150" className="w-full h-auto max-h-40">
          <defs>
            <marker id="pa" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#3B82F6" />
            </marker>
          </defs>
          {[
            ['New', 65, 50],
            ['Ready', 200, 50],
            ['Running', 360, 50],
            ['Terminated', 540, 50],
            ['Waiting (Blocked)', 280, 122],
          ].map(([lbl, x, y]) => (
            <g key={String(lbl)}>
              <rect x={Number(x) - 54} y={Number(y) - 18} width="108" height="36" rx="8" fill="#1D4ED8" fillOpacity="0.13" stroke="#3B82F6" strokeWidth="1.6" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-medium">{lbl}</text>
            </g>
          ))}
          <line x1="119" y1="50" x2="146" y2="50" stroke="#3B82F6" strokeWidth="1.6" markerEnd="url(#pa)" />
          <line x1="254" y1="50" x2="306" y2="50" stroke="#3B82F6" strokeWidth="1.6" markerEnd="url(#pa)" />
          <line x1="414" y1="50" x2="486" y2="50" stroke="#3B82F6" strokeWidth="1.6" markerEnd="url(#pa)" />
          <line x1="340" y1="68" x2="305" y2="104" stroke="#3B82F6" strokeWidth="1.6" markerEnd="url(#pa)" />
          <line x1="250" y1="104" x2="215" y2="68" stroke="#3B82F6" strokeWidth="1.6" markerEnd="url(#pa)" />
        </svg>
      )}

      {type === 'sdlc' && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {['1. Planning', '2. Requirements', '3. System Design', '4. Implementation', '5. Testing & QA', '6. Deployment & Maintenance'].map(
            (step, i) => (
              <React.Fragment key={step}>
                <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#0F1A2E] border border-slate-200 dark:border-slate-700 font-medium text-slate-800 dark:text-slate-100">
                  {step}
                </span>
                {i < 5 && <span className="text-blue-500 font-bold">→</span>}
              </React.Fragment>
            )
          )}
        </div>
      )}

      {type === 'bias_variance' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#0F1A2E] p-3">
            <div className="font-semibold text-amber-700 dark:text-amber-400">Underfitting (High Bias)</div>
            <p className="text-slate-600 dark:text-slate-400 mt-1">High Train Error + High Val Error. Fix: richer features, higher capacity.</p>
          </div>
          <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-[#0F1A2E] p-3">
            <div className="font-semibold text-emerald-700 dark:text-emerald-400">Optimal Generalization</div>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Low Train Error + Low Val Error. Balanced bias and variance.</p>
          </div>
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-[#0F1A2E] p-3">
            <div className="font-semibold text-rose-700 dark:text-rose-400">Overfitting (High Variance)</div>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Tiny Train Error + High Val Error. Fix: L1/L2, pruning, more data.</p>
          </div>
        </div>
      )}

      {type === 'cia_triad' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            ['Confidentiality', 'Encryption (AES/TLS), RBAC — Prevents unauthorized reading'],
            ['Integrity', 'SHA-256 Hashing, HMAC, Signatures — Prevents tampering'],
            ['Availability', 'Redundancy, Backups, DDoS Mitigation — Ensures uptime'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] p-3">
              <div className="font-semibold text-blue-700 dark:text-blue-400">{k}</div>
              <div className="text-slate-600 dark:text-slate-400 mt-1">{v}</div>
            </div>
          ))}
        </div>
      )}

      {type === 'memory_hierarchy' && (
        <div className="space-y-1.5 max-w-md mx-auto text-center text-xs">
          {[
            ['CPU Registers (~1 ns)', 'w-2/5 bg-blue-600 text-white'],
            ['L1 / L2 / L3 Cache (~1–15 ns)', 'w-3/5 bg-blue-500 text-white'],
            ['Main RAM (~60–100 ns)', 'w-4/5 bg-slate-700 text-white'],
            ['NVMe SSD / HDD (ms, Highest Capacity)', 'w-full bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100'],
          ].map(([label, cls]) => (
            <div key={label} className={`mx-auto py-2 px-3 rounded font-medium ${cls}`}>
              {label}
            </div>
          ))}
        </div>
      )}

      {type === 'http_cycle' && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {[
            '1. DNS Lookup (53)',
            '2. TCP 3-Way Handshake',
            '3. TLS Handshake (443)',
            '4. HTTP Request (Method + Headers)',
            '5. Server Status Code (2xx/4xx/5xx)',
          ].map((step) => (
            <div key={step} className="flex-1 min-w-[110px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] p-2.5 text-center font-medium">
              {step}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
