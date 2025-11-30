"use client";
import { cn } from "@/lib/utils";
import { Offer } from "@/redux/api/offerApi";
import { useEffect, useState } from "react";
import SingleOffer from "../Forex_Features/Offers/SingleOffer";

export default function TopOffer({
  offers,
  slug,
}: {
  offers: Offer[];
  slug: string;
}) {
  const [showOffer, setShowOffer] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowOffer(scrollPosition > 550);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup correctly
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (offers.length === 0) return null;

  return (
    <div
      className={cn(
        "fixed z-30 lg:hidden top-22 w-full right-0 bg-background transition-all duration-300",
        !showOffer && "-top-20"
      )}>
      <SingleOffer hideBlackHoles slug={slug} onlyShowMatch />
    </div>
  );
}
