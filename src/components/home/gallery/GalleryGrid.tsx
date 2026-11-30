"use client";

import { useState } from "react";
import { galleryItems } from "@/data/home/gallery";
import type { GalleryItem } from "@/types/home";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { Modal } from "@/components/ui/Modal";
import { cn, surfaceTone } from "@/lib/utils";

function GalleryTile({ item, detailed }: { item: GalleryItem; detailed: boolean }) {
  return (
    <>
      <PhotoSlot
        src={item.image}
        alt={item.imageAlt}
        className="aspect-[4/3] w-full"
        imageClassName="motion-safe:transition motion-safe:duration-300 group-hover:scale-[1.03]"
        sizes={item.featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
      />
      <span className="block px-4 py-3 font-heading text-base font-semibold text-navy sm:text-lg">{item.title}</span>
      {detailed ? <span className="block px-4 pb-4 text-sm text-body">{item.caption}</span> : null}
    </>
  );
}

export function GalleryGrid({ detailed = false }: { detailed?: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = galleryItems.find((item) => item.id === activeId);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
        {galleryItems.map((item) => (
          <li key={item.id} id={item.id} className={cn("scroll-mt-32", item.featured && "col-span-2 row-span-2")}>
            {item.image ? (
              <button
                type="button"
                className={cn("group h-full w-full overflow-hidden text-left shadow-soft", surfaceTone[item.tone], "rounded-[1.5rem]")}
                onClick={() => setActiveId(item.id)}
              >
                <GalleryTile item={item} detailed={detailed} />
              </button>
            ) : (
              <div className={cn("h-full overflow-hidden text-left shadow-soft", surfaceTone[item.tone], "rounded-[1.5rem]")}>
                <GalleryTile item={item} detailed={detailed} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <Modal open={Boolean(active)} title={active?.title ?? "Gallery"} onClose={() => setActiveId(null)}>
        {active ? (
          <div>
            <PhotoSlot src={active.image} alt={active.imageAlt} className="aspect-[4/3] w-full rounded-2xl" sizes="80vw" />
            <p className="mt-4 text-base leading-7 text-body">{active.caption}</p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
