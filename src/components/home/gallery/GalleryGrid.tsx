"use client";

import { useState } from "react";
import { galleryItems } from "@/data/home/gallery";
import type { GalleryItem } from "@/types/home";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { Modal } from "@/components/ui/Modal";
import { cn, surfaceTone } from "@/lib/utils";

const approvedItems = galleryItems.filter((item) => item.status === "approved");
const previewItems = approvedItems.length > 0 ? approvedItems.slice(0, 5) : galleryItems.slice(0, 5);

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
  const active = previewItems.find((item) => item.id === activeId);

  return (
    <>
      {previewItems.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 tablet:grid-cols-4 tablet:grid-rows-2">
          {previewItems.map((item) => (
            <li key={item.id} id={item.id} className={cn("scroll-mt-32", item.featured && "col-span-2 row-span-2")}>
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
