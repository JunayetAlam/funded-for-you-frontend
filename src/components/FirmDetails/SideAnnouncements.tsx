import { Megaphone } from "lucide-react";
import { IoMegaphone } from "react-icons/io5";
import { Button } from "../ui/button";
import SingleAnnouncement from "../Forex_Features/Announcements/SingleAnnouncement";
import { announcements } from "@/data";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function SideAnnouncements({ slug }: { slug: string }) {
    const t = await getTranslations('SideAnnouncements');

    return (
        <div className="w-full lg:w-74 space-y-2 text-sm">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                    <IoMegaphone className="text-primary" size={24} />
                    <h2 className="font-semibold">{t('title')}</h2>
                </div>
                <Link href={`${slug}/announcements`}>
                    <Button className="px-0!" variant={'link'}>
                        {t('seeAll')}
                    </Button>
                </Link>
            </div>
            <SingleAnnouncement smallVersion announcement={announcements[0]} />
        </div>
    );
}