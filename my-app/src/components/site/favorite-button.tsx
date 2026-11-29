"use client";

import { Heart } from "lucide-react";
import toast from "react-hot-toast";

import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export default function FavoriteButton({
  slug,
  name,
  labelled = false,
  className,
}: {
  slug: string;
  name: string;
  labelled?: boolean;
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(slug);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={
        saved ? `Remove ${name} from saved properties` : `Save ${name}`
      }
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const nowSaved = toggle(slug);
        toast.success(
          nowSaved ? `${name} saved to your list` : `${name} removed from saved`,
        );
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full text-navy transition-all duration-300",
        labelled
          ? "h-12 w-full border border-navy/15 px-6 text-[13px] font-medium hover:border-navy/40"
          : "size-10 border border-white/60 bg-white/85 backdrop-blur-md hover:bg-white",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-4 transition-colors",
          saved ? "fill-gold text-gold" : "text-navy/70",
        )}
      />
      {labelled ? (
        <span>{saved ? "Saved" : "Save property"}</span>
      ) : (
        <span className="sr-only">{saved ? "Saved" : "Save"}</span>
      )}
    </button>
  );
}
