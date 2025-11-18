import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Announcement } from "@/data";
import { cn } from "@/lib/utils";

export default function SingleAnnouncement({ announcement, smallVersion }: { announcement: Announcement, smallVersion?: boolean }) {
    return (
        <Card className="w-full border-border">
            <CardHeader>
                <div className="flex flex-col md:flex-row gap-6">
                    {
                        !smallVersion && <div className="shrink-0">
                        <img
                            src={announcement.image}
                            alt={announcement.title}
                            className="w-full md:w-80 h-48 object-cover rounded-lg"
                        />
                    </div>
                    }

                    <div className="flex-1">
                        <CardTitle className={cn('text-lg lg:text-2xl mb-4', smallVersion && 'text-base lg:text-lg')}>{announcement.title}</CardTitle>

                        {/* HTML CONTENT */}
                        <div
                            className="space-y-4 text-sm text-muted-foreground"
                            dangerouslySetInnerHTML={{ __html: announcement.content }}
                        />
                    </div>
                </div>
            </CardHeader>

            <Separator />

            <CardContent>
                <div className={cn('flex sm:items-center justify-between flex-col sm:flex-row gap-3', smallVersion && 'flex-col!')}>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{announcement.date}</span>
                    </div>

                    <Button asChild variant="outline" className="w-full">
                        <a href={announcement.button.url} target="_blank" rel="noopener noreferrer">
                            {announcement.button.text}
                        </a>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
