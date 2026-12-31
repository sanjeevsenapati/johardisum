import React, { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-stone-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-amber-100/80 px-1.5 py-0.5 font-mono text-xs text-stone-900"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-emerald-900 underline hover:text-orange-600"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderMarkdown(md: string): React.ReactNode[] {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const nodes: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    nodes.push(
      <ul key={`${keyPrefix}-ul`} className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
        {listItems.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`l-${idx}`);
      return;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2).trim());
      return;
    }

    flushList(`l-${idx}`);

    if (line.startsWith('# ')) {
      nodes.push(
        <h2 key={idx} className="font-display text-xl sm:text-2xl font-bold text-emerald-950">
          {renderInline(line.slice(2).trim())}
        </h2>
      );
    } else if (line.startsWith('## ')) {
      nodes.push(
        <h3 key={idx} className="font-display text-lg font-bold text-stone-900">
          {renderInline(line.slice(3).trim())}
        </h3>
      );
    } else {
      nodes.push(
        <p key={idx} className="text-sm sm:text-base text-stone-700 leading-relaxed">
          {renderInline(line)}
        </p>
      );
    }
  });

  flushList('end');
  return nodes;
}

export function AnnouncementSection() {
  const [markdown, setMarkdown] = useState<string>('');
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    let active = true;
    const primaryUrl = lang === 'or' ? './notice.or.md' : './notice.md';
    fetch(primaryUrl)
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        const trimmed = text.trim();
        if (trimmed) return trimmed;
        if (lang === 'or') {
          return fetch('./notice.md').then((r) => (r.ok ? r.text() : ''));
        }
        return '';
      })
      .then((text) => {
        if (active) setMarkdown(text.trim());
      })
      .catch(() => {
        // Ignore fetch errors if notice.md is absent
      });
    return () => {
      active = false;
    };
  }, [lang]);

  if (!markdown) return null;

  return (
    <section
      aria-label="Public Notice & Announcement"
      className="bg-amber-50/80 border-b border-amber-200 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-amber-300/80 shadow-xs p-5 sm:p-7">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div className="rounded-xl bg-orange-600 p-2.5 text-white shrink-0 mt-0.5">
              <Megaphone className="h-5 w-5" />
            </div>
            <div className="space-y-3 min-w-0 flex-1">
              <div className="inline-flex items-center rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900">
                {t.publicNoticeBadge}
              </div>
              <div className="space-y-2.5">{renderMarkdown(markdown)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
