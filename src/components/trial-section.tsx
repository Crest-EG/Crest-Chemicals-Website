"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Trial } from "../../content/trials";
import { products } from "../../content/products";
import type { Locale } from "../lib/routes";

type Props = {
  locale: Locale;
  copy: {
    eyebrow: string;
    title: string;
    watch: string;
    close: string;
    product: string;
  };
  trials: Trial[];
};

function TrialCard({ trial, locale, copy }: Omit<Props, "trials"> & { trial: Trial }) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const product = trial.product
    ? products.find((item) => item.id === trial.product)?.name[locale]
    : undefined;
  const safeYoutubeId = /^[a-zA-Z0-9_-]{11}$/.test(trial.youtubeId)
    ? trial.youtubeId
    : null;
  const thumbnail = safeYoutubeId
    ? `https://i.ytimg.com/vi/${safeYoutubeId}/hqdefault.jpg`
    : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialogOpen && dialog && !dialog.open) dialog.showModal();
    if (!dialogOpen && dialog?.open) dialog.close();
    if (dialogOpen) videoRef.current?.pause();
  }, [dialogOpen]);

  useEffect(() => {
    if (!dialogOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDialogOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [dialogOpen]);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video || !trial.preview) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (
          visible &&
          window.matchMedia("(hover: none)").matches &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          void video.play().catch((error: unknown) => {
            console.warn("Trial preview could not play", error);
          });
        } else if (!visible) {
          video.pause();
        }
      },
      { threshold: 0.55 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [trial.preview]);

  function playPreview() {
    if (
      trial.preview &&
      videoRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      void videoRef.current.play().catch((error: unknown) => {
        console.warn("Trial preview could not play", error);
      });
    }
  }

  function pausePreview() {
    videoRef.current?.pause();
  }

  return (
    <article
      className="trial-card"
      ref={cardRef}
      onMouseEnter={playPreview}
      onMouseLeave={pausePreview}
    >
      <button
        className="trial-media"
        type="button"
        onClick={() => setDialogOpen(true)}
        aria-label={`${copy.watch}: ${trial.title[locale]}`}
        disabled={!safeYoutubeId}
      >
        {thumbnail && (
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes="(max-width: 700px) 90vw, 33vw"
          />
        )}
        {trial.preview && (
          <video
            ref={videoRef}
            className="trial-preview"
            src={`/trials/${trial.preview}`}
            poster={thumbnail ?? undefined}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlay={(event) => event.currentTarget.classList.add("is-playing")}
            onPause={(event) => event.currentTarget.classList.remove("is-playing")}
          />
        )}
        <span className="trial-play-mark" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
      </button>
      <div className="trial-card-copy">
        <span className="trial-crop">{trial.crop[locale]}</span>
        <h3>{trial.title[locale]}</h3>
        {product && <p className="trial-product">{copy.product}: {product}</p>}
        <p>{trial.result[locale]}</p>
      </div>
      {dialogOpen && safeYoutubeId && (
        <dialog
          className="trial-dialog"
          ref={dialogRef}
          aria-label={`${copy.watch}: ${trial.title[locale]}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setDialogOpen(false);
          }}
          onCancel={() => setDialogOpen(false)}
          onClose={() => setDialogOpen(false)}
        >
          <button type="button" className="trial-close" onClick={() => setDialogOpen(false)}>
            {copy.close}
          </button>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${safeYoutubeId}?autoplay=1&rel=0`}
            title={trial.title[locale]}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </dialog>
      )}
    </article>
  );
}

export function TrialSection({ locale, copy, trials }: Props) {
  if (trials.length === 0) return null;

  return (
    <section className="trial-section section-pad" aria-labelledby="trials-heading">
      <div className="page-gutter">
        <div className="section-heading">
          <span className="eyebrow"><span className="eyebrow-dot" />{copy.eyebrow}</span>
          <h2 id="trials-heading">{copy.title}</h2>
        </div>
        <div className="trial-grid">
          {trials.map((trial) => (
            <TrialCard key={trial.id} trial={trial} locale={locale} copy={copy} />
          ))}
        </div>
      </div>
    </section>
  );
}
