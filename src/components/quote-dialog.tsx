"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Product } from "../../content/schema";
import type { LandingStrings } from "../../content/strings/types";
import { QuoteForm } from "./quote-form";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings;
  triggerClassName?: string;
  product?: Product;
  triggerLabel?: string;
};

export function QuoteDialog({
  locale,
  strings,
  triggerClassName = "quote-trigger",
  product,
  triggerLabel,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const [submitted, setSubmitted] = useState(false);
  const copy = strings.quoteDialog;

  useEffect(() => {
    const dialog = dialogRef.current;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && dialog?.open) {
        event.preventDefault();
        dialog.close();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function openDialog() {
    setSubmitted(false);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <button className={`button button-primary ${triggerClassName}`} type="button" onClick={openDialog}>
        {triggerLabel ?? strings.nav.quote}
      </button>
      <dialog
        className="quote-dialog"
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        onCancel={() => dialogRef.current?.close()}
      >
        <button
          className="dialog-close"
          type="button"
          aria-label={copy.close}
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        {submitted ? (
          <div className="dialog-success">
            <span className="eyebrow">{copy.successTitle}</span>
            <h2 id={dialogTitleId}>{copy.successText}</h2>
            <button
              className="button button-primary"
              type="button"
              onClick={() => dialogRef.current?.close()}
            >
              {copy.close}
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">{copy.title}</span>
            <h2 id={dialogTitleId}>{copy.description}</h2>
            <QuoteForm
              locale={locale}
              strings={copy}
              initialProduct={product}
              mode="dialog"
              onSuccess={() => setSubmitted(true)}
            />
          </>
        )}
      </dialog>
    </>
  );
}
