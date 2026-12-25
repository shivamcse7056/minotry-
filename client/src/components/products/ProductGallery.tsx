"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui";
import { cn } from "@/utils/cn";

export const ProductGallery = React.memo(function ProductGallery({
  images,
  alt,
  offerBadge,
}: {
  images: string[];
  alt: string;
  offerBadge?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images.length > 0 ? images : ["/images/hero-workspace.jpg"];

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-ink/10 bg-ink/[0.03] shadow-sm shadow-ink/[0.04]">
        {safeImages.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            className={cn(
              "absolute inset-0 transition-opacity duration-500 ease-in-out",
              idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            )}
          >
            <Image
              src={src}
              alt={`${alt} view ${idx + 1}`}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-in-out hover:scale-105"
            />
          </div>
        ))}

        {offerBadge && (
          <Badge
            variant="solid"
            className="absolute left-4 top-4 z-20 px-3 py-1 font-mono text-xs shadow-md"
          >
            {offerBadge}
          </Badge>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {safeImages.map((src, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`thumb-${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}`}
                aria-pressed={active}
                className={cn(
                  "relative h-18 w-24 sm:h-20 sm:w-28 shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300 ease-in-out cursor-pointer",
                  active
                    ? "border-primary shadow-sm shadow-primary/25"
                    : "border-ink/10 opacity-70 hover:opacity-100 hover:border-ink/30"
                )}
              >
                <Image
                  src={src}
                  alt={`${alt} thumbnail ${idx + 1}`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});
