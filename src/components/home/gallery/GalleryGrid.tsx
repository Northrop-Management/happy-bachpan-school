"use client";

import { useState } from "react";
import { galleryItems } from "@/data/home/gallery";
import type { GalleryItem } from "@/types/home";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { Modal } from "@/components/ui/Modal";
import { cn, surfaceTone } from "@/lib/utils";

const approvedItems = galleryItems.filter((item) => item.status === "approved");
const sourceItems = approvedItems.length > 0 ? approvedItems : galleryItems;
const featuredItem = sourceItems.find((item) => item.featured);
const supportingPhotoIds = [
  "play-area-prayer-dec-2026",
  "christmas",
  "classroom-dance",
  "classroom-circle-time",
];
const previewItems = featuredItem
  ? [
      featuredItem,
      ...supportingPhotoIds
        .map((id) => sourceItems.find((item) => item.id === id))
        .filter((item): item is GalleryItem => item !== undefined),
    ]
  : sourceItems.slice(0, 5);

function GalleryTile({ item, detailed }: { item: GalleryItem; detailed: boolean }) {
  return (
    <>
      <PhotoSlot
        src={item.image}
        alt={item.imageAlt}
        className="aspect-[4/3] w-full"
        sizes={item.featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
      />
      {detailed ? <span className="block px-4 pb-4 text-sm text-body">{item.caption}</span> : null}
    </>
  );
}

export function GalleryGrid({ detailed = false }: { detailed?: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = previewItems.find((item) => item.id === activeId);

  return (
    <>
      {previewItems.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 tablet:grid-cols-4 tablet:grid-rows-2">
          {previewItems.map((item) => (
            <li key={item.id} id={item.id} className={cn("scroll-mt-32", item.featured && "col-span-2 tablet:row-span-2")}>
              <button
                type="button"
                className={cn("group h-full w-full overflow-hidden text-left shadow-soft", surfaceTone[item.tone], "rounded-[1.5rem]")}
                onClick={() => setActiveId(item.id)}
              >
                <GalleryTile item={item} detailed={detailed} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="text-center text-body">
          Gallery images will appear here once they are available.
        </p>
      )}
      <Modal open={Boolean(active)} title={active?.title ?? "Gallery"} onClose={() => setActiveId(null)} imageOnly>
        {active ? (
          <PhotoSlot
            src={active.image}
            alt={active.imageAlt}
            className="h-[min(85dvh,60rem)] w-[min(92vw,80rem)]"
            fit="contain"
            sizes="92vw"
          />
        ) : null}
      </Modal>
    </>
  );
}
