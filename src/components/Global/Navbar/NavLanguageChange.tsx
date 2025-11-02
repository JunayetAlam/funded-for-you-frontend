"use client";

import React, { useState } from "react";
import LinearBorder from "../LinearBorder";
import { Globe } from "lucide-react";
import { TiArrowSortedDown } from "react-icons/ti";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function NavLanguageChange() {
    const [language, setLanguage] = useState("en");

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div>
                    <LinearBorder>
                        <div className="px-1 sm:px-2 py-1 flex items-center gap-1 cursor-pointer text-sm sm:text-base">
                            <Globe className="w-5 sm:w-6" />
                            <span>{language === "en" ? "E" : "أب"}</span>
                            <TiArrowSortedDown />
                        </div>
                    </LinearBorder>
                </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-36 p-2">
                <RadioGroup value={language} onValueChange={setLanguage} className="flex flex-col gap-2">
                    <DropdownMenuItem asChild>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <RadioGroupItem value="en" />
                            English
                        </label>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <RadioGroupItem value="ar" />
                            Arabic
                        </label>
                    </DropdownMenuItem>
                </RadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
