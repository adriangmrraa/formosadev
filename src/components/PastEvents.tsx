"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import type { EventVenue, PastEvent } from "../lib/types";
import { EventGallery } from "./EventGallery";

/** Compact venue line: address + small logo + external link (never a card). */
function VenueLine({ venue }: { venue: EventVenue }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="inline-flex items-center gap-2 text-sm font-light text-text-muted">
        <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent" />
        {venue.name} — {venue.address}
      </span>
      <a
        href={venue.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar el sitio de ${venue.name}`}
        className="inline-flex min-h-8 items-center gap-2 rounded-control border border-hairline px-2.5 py-1 transition-colors hover:border-lapacho focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <Image
          src={venue.logoSrc}
          alt={venue.logoAlt}
          width={640}
          height={360}
          className="h-6 w-auto object-contain"
        />
        <ArrowUpRight aria-hidden="true" className="size-4 text-text-muted" />
      </a>
    </div>
  );
}

/** Thumbnail used in the event switcher: the first media item (or its poster). */
function coverOf(event: PastEvent) {
  const first = event.media[0];
  if (!first) return null;
  return first.kind === "video"
    ? { src: first.poster, alt: first.title }
    : { src: first.src, alt: first.alt };
}

/**
 * Past events showcase. With a single event it renders just its detail; with
 * several it adds a horizontally scrollable switcher strip (arrow keys work)
 * so visitors can move between recaps. Newest event should come first in the
 * `events` array.
 */
export function PastEvents({ events }: { events: PastEvent[] }) {
  const [activeId, setActiveId] = useState(events[0]?.id);
  const active =
    events.find((event) => event.id === activeId) ?? events[0];

  if (!active) return null;

  const moveEvent = (delta: number) => {
    const currentIndex = events.findIndex((event) => event.id === active.id);
    const next = events[(currentIndex + delta + events.length) % events.length];
    setActiveId(next.id);
  };

  const onSwitcherKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    moveEvent(event.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <div>
      {events.length > 1 ? (
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => moveEvent(-1)}
            aria-label="Ver evento anterior"
            className="flex size-11 shrink-0 items-center justify-center rounded-pill border border-hairline-strong bg-surface text-text transition-all duration-300 ease-[var(--ease-editorial)] hover:-translate-y-0.5 hover:border-lapacho hover:text-lapacho focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.96] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <div
            role="group"
            aria-label="Elegir evento anterior"
            onKeyDown={onSwitcherKeyDown}
            className="-mx-1 flex min-w-0 flex-1 gap-3 overflow-x-auto px-1 pb-2 sm:gap-4"
          >
            {events.map((event, index) => {
            const cover = coverOf(event);
            const isActive = event.id === active.id;
            return (
              <button
                key={event.id}
                type="button"
                onClick={() => setActiveId(event.id)}
                aria-pressed={isActive}
                style={{ "--i": index } as CSSProperties}
                className={`stagger-item group flex w-60 shrink-0 flex-col overflow-hidden rounded-card border bg-surface text-left transition-all duration-500 ease-[var(--ease-editorial)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-72 ${
                  isActive
                    ? "border-lapacho ring-2 ring-lapacho/40"
                    : "border-hairline hover:border-hairline-strong"
                }`}
              >
                {cover ? (
                  <Image
                    src={cover.src}
                    alt=""
                    width={640}
                    height={360}
                    className="aspect-video w-full object-cover"
                  />
                ) : null}
                <span className="flex flex-1 flex-col p-3 sm:p-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    {event.descriptor}
                  </span>
                  <span className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-text">
                    {event.title}
                  </span>
                  <span className="mt-auto pt-2 text-xs text-text-muted">
                    {event.date}
                  </span>
                </span>
              </button>
            );
            })}
          </div>
          <button
            type="button"
            onClick={() => moveEvent(1)}
            aria-label="Ver siguiente evento"
            className="flex size-11 shrink-0 items-center justify-center rounded-pill border border-hairline-strong bg-surface text-text transition-all duration-300 ease-[var(--ease-editorial)] hover:-translate-y-0.5 hover:border-lapacho hover:text-lapacho focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.96] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      ) : null}

      <article key={active.id} className="event-panel mt-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          {active.descriptor}
        </p>
        <h3 className="mt-3 text-2xl font-bold leading-snug md:text-3xl">
          {active.title}
        </h3>
        <p className="mt-3 text-sm font-light text-text-muted">{active.date}</p>
        {active.venue ? (
          <VenueLine venue={active.venue} />
        ) : (
          <p className="mt-3 text-sm font-light text-text-muted">{active.location}</p>
        )}
        <p className="mt-4 max-w-2xl font-light leading-relaxed text-text-muted">
          {active.description}
        </p>
        {active.url ? (
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Ver la publicación del evento
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        ) : null}
        <div className="mt-8">
          <EventGallery media={active.media} eventTitle={active.title} />
        </div>
      </article>
    </div>
  );
}
