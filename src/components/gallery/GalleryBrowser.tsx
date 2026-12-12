"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { GalleryCategory, GalleryCategoryId, GalleryItem } from "@/types/home";

interface GalleryBrowserProps {
  categories: GalleryCategory[];
  photos: GalleryItem[];
}

export function GalleryBrowser({ categories, photos }: GalleryBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategoryId | "all">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const filteredPhotos =
    selectedCategory === "all" ? photos : photos.filter((photo) => photo.category === selectedCategory);
  const activePhoto = activeIndex === null ? null : filteredPhotos[activeIndex] ?? null;

  const movePhoto = useCallback(
    (direction: -1 | 1) => {
      setActiveIndex((currentIndex) => {
        if (currentIndex === null || filteredPhotos.length < 2) return currentIndex;
        return (currentIndex + direction + filteredPhotos.length) % filteredPhotos.length;
      });
    },
    [filteredPhotos.length],
  );

  useEffect(() => {
    function syncCategoryFromHash() {
      const categoryId = window.location.hash.slice(1);
      const category = categories.find((item) => item.id === categoryId);
      if (category) setSelectedCategory(category.id);
    }

    syncCategoryFromHash();
    window.addEventListener("hashchange", syncCategoryFromHash);
    return () => window.removeEventListener("hashchange", syncCategoryFromHash);
  }, [categories]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activePhoto && !dialog.open) dialog.showModal();
    if (!activePhoto && dialog.open) dialog.close();
  }, [activePhoto]);

  useEffect(() => {
    if (!activePhoto) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        movePhoto(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        movePhoto(1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        setActiveIndex(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, movePhoto]);

  function handleTouchStart(event: React.TouchEvent<HTMLElement>) {
    touchStartX.current = event.touches.item(0)?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    const touch = event.changedTouches.item(0);
    if (!touch || touchStartX.current === null) return;

    const distance = touch.clientX - touchStartX.current;
    if (Math.abs(distance) > 48) movePhoto(distance < 0 ? 1 : -1);
    touchStartX.current = null;
  }

  return (
    <>
      <div id="celebrations" className="flex flex-wrap justify-center gap-2 scroll-mt-32" role="group" aria-label="Filter gallery photos">
        <FilterButton
          label="All Photos"
          count={photos.length}
          selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
        />
        {categories.map((category) => (
          <FilterButton
            key={category.id}
            label={category.label}
            count={photos.filter((photo) => photo.category === category.id).length}
            selected={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
          />
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {filteredPhotos.length} {filteredPhotos.length === 1 ? "photo" : "photos"} shown
        {selectedCategory !== "all" ? ` in ${categories.find((category) => category.id === selectedCategory)?.label}` : ""}
      </p>

      {filteredPhotos.length > 0 ? (
        <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => (
            <li key={photo.id} className="mb-5 break-inside-avoid">
              <motion.button
                type="button"
                className="group block w-full text-left focus-visible:rounded-2xl"
                aria-label={`Open photo: ${photo.title}`}
                onClick={() => setActiveIndex(index)}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
              >
                <Image
                  src={photo.image}
                  alt={photo.imageAlt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="block h-auto w-full rounded-2xl"
                />
              </motion.button>
            </li>
          ))}
        </ul>
      ) : (
        <div role="status" className="mx-auto mt-8 max-w-3xl rounded-3xl border border-primary/10 bg-mint px-6 py-10 text-center sm:px-10 sm:py-12">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-primary" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-7" stroke="currentColor" strokeWidth="1.7">
              <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
              <circle cx="8.5" cy="9" r="1.5" />
              <path d="m5 17 4.5-4 3 2.5 2.5-2 4 3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="mt-4 font-heading text-2xl font-semibold text-navy">
            {photos.length === 0 ? "No approved school photos yet" : "No photos in this category yet"}
          </h3>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-body">
            {photos.length === 0
              ? "We’ll share real classroom, activity and celebration moments here only after the school has confirmed they are approved for publication."
              : "Choose another category to browse the available school photos."}
          </p>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-lightbox-title"
        aria-describedby="gallery-lightbox-instructions"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveIndex(null);
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-[#102016] p-0 text-white backdrop:bg-deep/90"
      >
        {activePhoto ? (
          <div className="flex h-full flex-col">
            <header className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 sm:px-7 sm:py-5">
              <div>
                <h2 id="gallery-lightbox-title" className="sr-only">{activePhoto.title}</h2>
                <p id="gallery-lightbox-instructions" className="sr-only">
                  Use the left and right arrow keys or the previous and next buttons to browse photos. On touchscreens, swipe the image.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="min-w-12 text-center text-sm text-white/75" aria-live="polite">
                  {activeIndex === null ? 0 : activeIndex + 1} / {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close photo viewer"
                  className="inline-flex size-10 items-center justify-center rounded-full bg-sun text-navy transition hover:bg-white"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-3 pb-5 touch-pan-y sm:px-7"
              onClick={(event) => {
                if (event.target === event.currentTarget) setActiveIndex(null);
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative h-[70dvh] max-h-[56rem] w-full max-w-6xl">
                <button
                  type="button"
                  onClick={() => movePhoto(-1)}
                  disabled={filteredPhotos.length < 2}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 disabled:opacity-40 sm:left-4"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
                <button
                  type="button"
                  onClick={() => movePhoto(1)}
                  disabled={filteredPhotos.length < 2}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 disabled:opacity-40 sm:right-4"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

function FilterButton({
  label,
  count,
  selected,
  onClick,
}: {
  label: string;
  count: number;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-offset-2",
        selected
          ? "border-deep bg-deep text-white"
          : "border-navy/10 bg-white text-navy hover:border-primary hover:text-primary",
      )}
    >
      {label} <span className={cn("ml-1", selected ? "text-white/75" : "text-body")}>({count})</span>
    </button>
  );
}
