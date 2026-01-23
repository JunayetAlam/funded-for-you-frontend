"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { useCurrentToken, logout } from "@/redux/authSlice";
import { useGetMeQuery } from "@/redux/api/userApi";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AppConfig } from "@/config";

// icons
import { User, LayoutDashboard, LogOut, Box } from "lucide-react";
import { Separator } from "../ui/separator";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import useIsArabic from "@/hooks/useIsArabic";

export default function NavProfile() {
  const t = useTranslations("Navbar"); // 🔥 For i18n
  const isArabic = useIsArabic()
  const dispatch = useAppDispatch();
  const router = useRouter();
  const token = useAppSelector(useCurrentToken);
  const { data, isLoading } = useGetMeQuery(undefined, { skip: !token });

  const profileUrl = data?.data?.profile
    ? `${AppConfig.backendUrl}${data.data.profile}`
    : undefined;

  const handleLogout = () => {
    dispatch(logout());
    router.push("/auth/sign-in");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {isLoading ? (
          <Skeleton className="h-11 w-11 rounded-full" />
        ) : (
          <Avatar className="w-10 h-10 aspect-square cursor-pointer border-primary/60 border">
            <AvatarImage
              className="object-cover"
              src={profileUrl || ""}
              alt={t("profileImage")}
            />
            <AvatarFallback>
              <p className="text-xs md:text-base">
                {data?.data?.firstName?.slice(0, 1) || "N"}
                {data?.data?.lastName?.slice(0, 1) || "A"}
              </p>
            </AvatarFallback>
          </Avatar>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="p-4">
        <div className="flex gap-3 items-center pb-4">
          <Avatar className="w-9 md:w-11 h-9 md:h-11 aspect-square cursor-pointer">
            <AvatarImage
              className="object-cover"
              src={profileUrl || ""}
              alt={t("profileImage")}
            />
            <AvatarFallback>
              <p className="text-xs md:text-base">
                {data?.data?.firstName?.slice(0, 1) || "N"}
                {data?.data?.lastName?.slice(0, 1) || "A"}
              </p>
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-base md:text-lg font-semibold">
              {data?.data?.firstName} {data?.data?.lastName}
            </h3>
            <p className="text-sm">{data?.data?.email}</p>
          </div>
        </div>

        {/* <DropdownMenuItem dir={isArabic ? 'rtl' : 'ltr'} asChild>
          <Link href="overview" className="flex items-center gap-2">
            <LayoutDashboard size={16} /> {t("overview")}
          </Link>
        </DropdownMenuItem> */}

        <DropdownMenuItem dir={isArabic ? 'rtl' : 'ltr'} asChild>
          <Link href="profile" className="flex items-center gap-2">
            <User size={16} /> {t("profile")}
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem dir={isArabic ? 'rtl' : 'ltr'} asChild>
          <Link href="/onboarding" className="flex items-center gap-2">
            <Box size={16} /> {t("onboarding")}
          </Link>
        </DropdownMenuItem>

        <Separator />

        <DropdownMenuItem
          dir={isArabic ? 'rtl' : 'ltr'}
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 cursor-pointer font-medium"
        >
          <LogOut size={16} /> {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
