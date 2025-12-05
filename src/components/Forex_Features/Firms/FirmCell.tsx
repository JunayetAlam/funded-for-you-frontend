"use client";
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
  return (
    <TableCell
      className={cn("sticky left-0 bg-background z-10", isArabic && "right-0")}
    >
      <Link
        href={`${isFutures ? "/futures/" : "/"}firms/${company.slug}`}
        className="flex items-center gap-2"
      >
        <div className="bg-primary3 max-w-max rounded-lg overflow-hidden border border-border">
          <div className="w-8 xl:w-12 aspect-square relative">
            <Image
              src={company.image}
              alt="image"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <h2 className="text-base md:text-lg xl:text-xl font-semibold">
          {company.name}
        </h2>
      </Link>
    </TableCell>
  );
}
