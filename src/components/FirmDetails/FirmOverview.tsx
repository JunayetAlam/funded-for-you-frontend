import { Badge } from '@/components/ui/badge';
import { Separator } from '../ui/separator';
import defaultLogo from '@/assets/platform.png'
import Image from 'next/image';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import FO_Sidebar from './FO_Sidebar';
import SideAnnouncements from './SideAnnouncements';
import { getTranslations } from 'next-intl/server';

export default async function FirmOverview({ slug }: { slug: string }) {
    const t = await getTranslations('FirmOverview');

    // Company data stored in one object (kept dynamic as requested)
    const company = {
        brokers: [
            { name: "ACG Markets", icon: defaultLogo },
            { name: "XM Broker", icon: defaultLogo },
            { name: "Exness", icon: defaultLogo },
        ],

        paymentMethods: [
            { name: "Apple Pay", icon: defaultLogo },
            { name: "Crypto", icon: defaultLogo },
            { name: "credit/debit card", icon: defaultLogo },
            { name: "Google pay", icon: defaultLogo },
            { name: "Neteller", icon: defaultLogo },
            { name: "Paypal", icon: defaultLogo },
            { name: "Skrill", icon: defaultLogo },
        ],

        platforms: [
            { name: "cTrader", icon: defaultLogo },
            { name: "DXTrade", icon: defaultLogo },
            { name: "MT5", icon: defaultLogo },
            { name: "TradeLocker", icon: defaultLogo },
        ],

        payoutMethods: [
            { name: "Crypto", icon: defaultLogo },
            { name: "credit/debit card", icon: defaultLogo },
            { name: "Skrill", icon: defaultLogo },
        ],
        instruments: [{ name: 'CFD' }],
        assets: ['FX', 'Metals', 'Indices', 'Energy'].map(item => ({ name: item })),
        assetsData: [
            { Assets: "FX", Instant: "n/a", "1-Step": "1:30", "2-Steps": "1:100", "3-Steps": "1:50" },
            { Assets: "FX", Instant: "n/a", "1-Step": "1:30", "2-Steps": "1:100", "3-Steps": "1:50" },
            { Assets: "FX", Instant: "n/a", "1-Step": "1:30", "2-Steps": "1:100", "3-Steps": "1:50" },
            { Assets: "FX", Instant: "n/a", "1-Step": "1:30", "2-Steps": "1:100", "3-Steps": "1:50" }
        ],
        commissions: [
            { asset: "FX", raw: "$5", standard: "$0" },
            { asset: "Metals", raw: "$5", standard: "$0" },
            { asset: "Indices", raw: null, standard: null },
            { asset: "Energy", raw: "No Commissions", standard: null },
        ],
        "consistencyRules": [
            {
                description:
                    "The on-demand payout option includes a 40% consistency rule requirement and a minimum of 2% gross profit.",
            },
        ],
        "firmRules": [
            {
                type: 'Inactivity Rule',
                points: [
                    "All accounts will be deactivated after 30 days of inactivity.",
                    "To avoid deactivation, log in and maintain an active connection.",
                    "Once deactivated, accounts cannot be restored.",
                ],
            },
            {
                type: 'All or Nothing',
                points: ["All or nothing practices are prohibited."],
            },
        ],
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>

            <div className="flex gap-8 relative flex-col lg:flex-row">

                {/* Sidebar Navigation */}
                <div className='sticky top-37 lg:top-1/3 h-max bg-background z-20'>
                    <FO_Sidebar />
                </div>

                {/* Main Content */}
                <div className='flex-1 space-y-6'>

                    {/* Firm Overview */}
                    <section id="firm-overview" className="space-y-6 scroll-mt-[270px]">
                        <div className='font-bold text-lg md:text-xl'>{t('sections.firmOverview')}</div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-sm font-medium mb-3">{t('labels.broker')}</h3>
                                <BadgeList items={company.brokers} />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">{t('labels.platform')}</h3>
                                <BadgeList items={company.platforms} />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">{t('labels.paymentMethods')}</h3>
                                <BadgeList items={company.paymentMethods} />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">{t('labels.payoutMethods')}</h3>
                                <BadgeList items={company.payoutMethods} />
                            </div>
                        </div>
                    </section>

                    <Separator />

                    {/* Instruments and Assets */}
                    <section id="instruments-and-assets" className="space-y-6 scroll-mt-[270px]">
                        <div className='font-bold text-lg md:text-xl'>{t('sections.instrumentsAndAssets')}</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-sm font-medium mb-3">{t('labels.instruments')}</h3>
                                <BadgeList items={company.instruments} />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">{t('labels.assets')}</h3>
                                <BadgeList items={company.assets} />
                            </div>
                        </div>
                    </section>

                    <Separator />

                    {/* Leverage */}
                    <section id="leverage" className="overflow-x-auto space-y-6 scroll-mt-[270px]">
                        <div className='font-bold text-lg md:text-xl'>{t('sections.leverage')}</div>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{t('tableHeaders.assets')}</TableHead>
                                    <TableHead>{t('tableHeaders.instant')}</TableHead>
                                    <TableHead>{t('tableHeaders.oneStep')}</TableHead>
                                    <TableHead>{t('tableHeaders.twoSteps')}</TableHead>
                                    <TableHead>{t('tableHeaders.threeSteps')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody colSpan={5}>
                                {company.assetsData.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{item.Assets}</TableCell>
                                        <TableCell>{item.Instant}</TableCell>
                                        <TableCell>{item["1-Step"]}</TableCell>
                                        <TableCell>{item["2-Steps"]}</TableCell>
                                        <TableCell>{item["3-Steps"]}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </section>

                    <Separator />

                    {/* Commissions */}
                    <section id="commissions" className="space-y-6 scroll-mt-[270px]">
                        <div className='font-bold text-lg md:text-xl'>{t('sections.commissions')}</div>
                        <div className='grid grid-cols-2 gap-5'>
                            {company.commissions.map((item, idx) => {
                                const commissionArray = [];
                                if (item.raw) commissionArray.push(`${t('commissionTypes.raw')}: ${item.raw}`);
                                if (item.standard) commissionArray.push(`${t('commissionTypes.standard')}: ${item.standard}`);
                                return (
                                    <div key={idx} className='bg-foreground/10 py-2 px-3 rounded-lg border border-border'>
                                        <h4 className='text-foreground/80'>{item.asset}</h4>
                                        <p>{commissionArray.join(' | ')}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <Separator />

                    {/* Consistency Rules */}
                    <section id="consistency-rules" className="space-y-6 scroll-mt-[270px]">
                        <div className='font-bold text-lg md:text-xl'>{t('sections.consistencyRules')}</div>
                        <div className='text-sm md:text-base'>
                            {company.consistencyRules.map((item, idx) => <p key={idx}>{item.description}</p>)}
                        </div>
                    </section>

                    <Separator />

                    {/* Firm Rules */}
                    <section id="firm-rules" className="space-y-6 scroll-mt-[270px]">
                        <div className='font-bold text-lg md:text-xl'>{t('sections.firmRules')}</div>
                        <div className='text-sm md:text-base space-y-5'>
                            {company.firmRules.map((item, idx) => (
                                <div className='space-y-3' key={idx}>
                                    <p>{item.type}</p>
                                    <ul className='space-y-1'>
                                        {item.points.map((p, i) => (
                                            <div key={i} className='flex gap-2'>
                                                <div className='w-1.5 h-1.5 rounded-full bg-foreground mt-2'></div>
                                                <li className='desc'>{p}</li>
                                            </div>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <div className='lg:sticky lg:top-60 h-max bg-background z-20'>
                    <SideAnnouncements slug={slug} />
                </div>
            </div>
        </div>
    );
}

function BadgeList({
    items,
}: {
    items: { name: string; icon?: any }[];
}) {
    return (
        <div className="flex flex-wrap gap-3">
            {items?.map((item, i) => (
                <Badge
                    key={i}
                    variant={'secondary'}
                    className='px-3 py-1 gap-2 bg-primary/15'
                >
                    {item.icon && <Image
                        src={item.icon}
                        alt={item.name}
                        width={16}
                        height={16}
                        className="rounded-full object-cover"
                    />}
                    <span className="text-xs font-medium">{item.name}</span>
                </Badge>
            ))}
        </div>
    );
}