import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

/** Accessible FAQ accordion built on native <details>/<summary> (keyboard + screen-reader friendly, no JS). */
export function FaqList({ items, defaultOpenFirst = false }: { items: FaqItem[]; defaultOpenFirst?: boolean }) {
  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {items.map((faq, i) => (
        <details key={faq.question} className="group" open={defaultOpenFirst && i === 0}>
          <summary className="flex items-center justify-between gap-4 px-5 py-5 text-left font-semibold text-slate-900 hover:bg-slate-50 md:px-6">
            <span>{faq.question}</span>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-700 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-5 leading-relaxed text-slate-600 md:px-6">{faq.answer}</div>
        </details>
      ))}
    </div>
  );
}
