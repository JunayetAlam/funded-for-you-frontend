import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

type Props = {
  endDate: string; // e.g. "2026-01-23" or ISO string
};

export default function EndDateBadge({ endDate }: Props) {
  const calculateTimeLeft = () => {
    const diff = new Date(endDate).getTime() - new Date().getTime();

    if (diff <= 0) return null;

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  // Format expired date
  const expiredAt = new Date(endDate).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  if (!timeLeft) {
    return (
      <Badge
        className="
    bg-red-500/20
    text-white-600
    backdrop-blur-md
    border border-red-500/30
    shadow-md
    text-xs
  "
      >
        Expired at {expiredAt}
      </Badge>
    );
  }

  return (
    <Badge
      className="
    bg-primary/10
    backdrop-blur-md
    border border-primary/20
    text-white
    shadow-lg
    px-3 py-1
    rounded-full
  "
    >
      ⏳ {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
      {timeLeft.seconds}s
    </Badge>
  );
}
