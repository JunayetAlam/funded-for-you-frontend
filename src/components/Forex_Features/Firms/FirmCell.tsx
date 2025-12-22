"use client";
import { useEffect, useState, useRef } from "react";
import { TableCell } from "@/components/ui/table";
import useIsArabic from "@/hooks/useIsArabic";
import useIsFutures from "@/hooks/useIsFutures";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";

export default function FirmCell({
  company,
}: {
  company: { slug: string; image: string | StaticImageData; name: string };
}) {
  const isArabic = useIsArabic();
  const isFutures = useIsFutures();
  const [scrollLeft, setScrollLeft] = useState(0);
  const cellRef = useRef<HTMLTableCellElement>(null);

  useEffect(() => {
    const table = cellRef.current?.closest("table");
    const scrollContainer = table?.parentElement;

    if (!scrollContainer) return;

    const handleScroll = () => {
      setScrollLeft(scrollContainer.scrollLeft);
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate width based on scroll position (0-30px range)
  const maxWidth = Math.max(0, 100 - (scrollLeft / 30) * 100);

  return (
    <TableCell
      ref={cellRef}
      className={cn("sticky left-0 bg-background z-10", isArabic && "right-0")}
    >
      <Link
        href={`${isFutures ? "/futures/" : "/"}firms/${company.slug}`}
        className="flex items-center gap-2"
      >
        <div className="bg-primary3 max-w-max rounded-lg overflow-hidden border border-border flex-shrink-0">
          <div className="w-8 xl:w-12 aspect-square relative">
            <Image
              src={company.image}
              alt="image"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div
          className="overflow-hidden transition-all duration-200 md:!max-w-none"
          style={{
            maxWidth: window.innerWidth < 768 ? `${maxWidth}px` : "none",
          }}
        >
          <h2 className="text-base md:text-lg xl:text-xl font-semibold whitespace-nowrap">
            {company.name}
          </h2>
        </div>
      </Link>
    </TableCell>
  );
}
