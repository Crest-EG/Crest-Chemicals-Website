"use client";

import { useId, useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const accordionId = useId();
  const [openItems, setOpenItems] = useState<ReadonlySet<number>>(() => new Set());

  function toggleItem(index: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <div className="faq-list">
      {items.map(({ question, answer }, index) => {
        const isOpen = openItems.has(index);
        const answerId = `${accordionId}-answer-${index}`;

        return (
          <article className="faq-item" data-open={isOpen} key={question}>
            <h3 className="faq-question">
              <button
                className="faq-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggleItem(index)}
              >
                <span>{question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-answer" id={answerId} aria-hidden={!isOpen}>
              <p>{answer}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
