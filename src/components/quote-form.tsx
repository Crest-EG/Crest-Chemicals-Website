"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Product } from "../../content/schema";
import type { LandingStrings } from "../../content/strings/types";
import { products } from "../../content/products";
import { localePath } from "../lib/routes";
import { siteConfig } from "../../site.config";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings["quoteDialog"];
  initialProduct?: Product;
  mode: "dialog" | "contact";
  onSuccess?: () => void;
};

export function QuoteForm({
  locale,
  strings,
  initialProduct,
  mode,
  onSuccess,
}: Props) {
  const [channel, setChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [selectedProductId, setSelectedProductId] = useState(initialProduct?.id ?? "");
  const [notice, setNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);
  const selectedProduct = products.find((product) => product.id === selectedProductId);
  const variants = selectedProduct?.variants ?? [];

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const packSize = String(data.get("packSize") ?? "").trim();
    const honeypot = String(data.get("website") ?? "").trim();

    if (honeypot) return;
    if (!phone && !email) {
      setNotice(strings.requiredNotice);
      form.querySelector<HTMLInputElement>('[name="phone"]')?.focus();
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    setNotice("");
    const sourceUrl = window.location.href;
    const productName = selectedProduct?.name[locale] ?? "";
    const summary = [
      `${strings.name}: ${name}`,
      phone ? `${strings.phone}: ${phone}` : "",
      email ? `${strings.email}: ${email}` : "",
      productName ? `${strings.product}: ${productName}` : "",
      packSize ? `${strings.packSize}: ${packSize}` : "",
      message ? `${strings.message}: ${message}` : "",
      sourceUrl,
    ].filter(Boolean).join("\n");

    if (channel === "whatsapp") {
      window.open(
        `${siteConfig.whatsapp}?text=${encodeURIComponent(summary)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      window.open(
        `mailto:${siteConfig.email}?subject=${encodeURIComponent(strings.title)}&body=${encodeURIComponent(summary)}`,
        "_blank",
        "noopener,noreferrer",
      );
    }

    const webhook = process.env.NEXT_PUBLIC_LEADS_WEBHOOK_URL;
    if (webhook) {
      const payload = {
        timestamp: new Date().toISOString(),
        locale,
        sourcePage: sourceUrl,
        name,
        phone,
        email,
        message,
        product: selectedProduct ? `${selectedProduct.id} — ${productName}` : "",
        packSize,
        channel,
      };
      void fetch(webhook, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      }).catch((error: unknown) => {
        console.error("Lead logging failed", error);
      });
    }

    form.reset();
    setSubmitted(true);
    onSuccess?.();
  }

  if (submitted && mode === "contact") {
    return (
      <div className="dialog-success contact-form-success" role="status">
        <span className="eyebrow">{strings.successTitle}</span>
        <p>{strings.successText}</p>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={submitQuote}>
      <label>
        {strings.name}
        <input name="name" autoComplete="name" required />
      </label>
      <div className="form-pair">
        <label>
          {strings.phone}
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          {strings.email}
          <input name="email" type="email" autoComplete="email" />
        </label>
      </div>
      <label>
        {strings.product}
        <select
          name="product"
          value={selectedProductId}
          onChange={(event) => setSelectedProductId(event.currentTarget.value)}
        >
          <option value="">{strings.productPlaceholder}</option>
          {products.map((product) => (
            <option value={product.id} key={product.id}>
              {product.name[locale]}
            </option>
          ))}
        </select>
      </label>
      {selectedProduct && (
        <label>
          {strings.packSize}
          {variants.length > 0 ? (
            <select name="packSize" defaultValue="">
              <option value="">{strings.packSizePlaceholder}</option>
              {variants.map(({ size }) => <option value={size} key={size}>{size}</option>)}
            </select>
          ) : (
            <input name="packSize" type="text" autoComplete="off" placeholder={strings.packSizePlaceholder} />
          )}
        </label>
      )}
      <label>
        {strings.message}
        <textarea
          name="message"
          placeholder={strings.messagePlaceholder}
          rows={mode === "contact" ? 5 : 3}
          required={mode === "contact"}
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <fieldset className="channel-options">
        <legend>{strings.channel}</legend>
        <label>
          <input
            type="radio"
            name="channel"
            value="whatsapp"
            checked={channel === "whatsapp"}
            onChange={() => setChannel("whatsapp")}
          />
          {strings.whatsapp}
        </label>
        <label>
          <input
            type="radio"
            name="channel"
            value="email"
            checked={channel === "email"}
            onChange={() => setChannel("email")}
          />
          {strings.emailChannel}
        </label>
      </fieldset>
      {notice && <p className="form-notice" role="alert">{notice}</p>}
      <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
        {strings.submit}
      </button>
      <p className="form-consent">
        {strings.consentBeforeLink}{" "}
        <Link href={localePath(locale, "/privacy/")}>{strings.privacyLinkLabel}</Link>
      </p>
    </form>
  );
}
