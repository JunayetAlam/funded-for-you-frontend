"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { useEffect, useState } from "react"
import CustomSlider from "@/components/Global/CustomSlider"
import { useTranslations } from "next-intl"

const handleSetSearchParams = (
    params: Record<string, string>,
    searchParams: URLSearchParams,
    router: ReturnType<typeof useRouter>
) => {
    const newParams = new URLSearchParams(searchParams.toString())

    Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === "" || (Array.isArray(value) && value.length === 0)) {
            newParams.delete(key)
        } else if (Array.isArray(value)) {
            newParams.set(key, JSON.stringify(value))
        } else {
            newParams.set(key, String(value))
        }
    })

    router.push(`?${newParams.toString()}`, { scroll: false })
}

export default function FirmAllFilters() {
    const t = useTranslations('Filters')
    const [isMobile, setIsMobile] = useState(false)
    const searchParams = useSearchParams()
    const router = useRouter()
    const filterOpen = searchParams.get('filterOpen') === 'true' ? true : false;
    
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1040)
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])
    
    const getYearsInOperation = () => {
        const years = searchParams.get("yearsInOperation")
        return years ? (years.split(',') || []).map((item: string) => Number(item)) : [0, 10]
    }

    const getMaxAllocation = () => {
        const allocation = searchParams.get("maxAllocation")
        return allocation ? (allocation.split(',') || []).map((item: string) => Number(item)) : [100000, 6000000]
    }

    const getArrayParam = (key: string) => {
        const value = searchParams.get(key)
        return value?.split(',') || []
    }

    const filters = {
        yearsInOperation: getYearsInOperation(),
        assets: getArrayParam("assets"),
        paymentMethods: getArrayParam("paymentMethods"),
        payoutMethods: getArrayParam("payoutMethods"),
        drawdown: getArrayParam("drawdown"),
        otherFeatures: getArrayParam("otherFeatures"),
        platforms: getArrayParam("platforms"),
        programType: getArrayParam("programType"),
        maxAllocation: getMaxAllocation(),
        typeOfFirm: getArrayParam("typeOfFirm"),
        countries: getArrayParam("countries"),
    }

    const toggleMultiSelect = (key: string, value: string) => {
        const current = filters[key as keyof typeof filters] as string[]
        const updated = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
        handleSetSearchParams({ [key]: updated.join(',') }, searchParams, router)
    }

    const resetFilters = () => {
        router.push(window.location.pathname, { scroll: false })
    }

    const getExpandedItems = () => {
        const expanded = searchParams.get("expanded")
        return expanded ? (expanded.split(',') || []) : []
    }

    const handleAccordionChange = (values: string[]) => {
        handleSetSearchParams({ expanded: values.join() }, searchParams, router)
    }

    const items = <>
        <Accordion
            type="multiple"
            value={getExpandedItems()}
            onValueChange={handleAccordionChange}
            className="w-full"
        >
            {/* type of firm  */}
            <AccordionItem value="typeOfFirm" className="border-gray-800">
                <AccordionTrigger className="text-base hover:no-underline text-success font-bold">
                    {t('typeOfFirm')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('cfd'), value: 'cfd' },
                            { name: t('cryptoOnly'), value: 'cryptoOnly' },
                            { name: t('stocksOnly'), value: 'stocksOnly' }
                        ].map((type) => (
                            <Badge
                                key={type.value}
                                className="cursor-pointer"
                                variant={filters.typeOfFirm.includes(type.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("typeOfFirm", type.value)}
                            >
                                {type.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="countries" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('countries')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <p className="text-xs text-gray-400 mb-3">
                        {t('countriesDescription')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('afghanistan'), value: 'afghanistan' },
                            { name: t('algeria'), value: 'algeria' },
                            { name: t('argentina'), value: 'argentina' },
                            { name: t('australia'), value: 'australia' },
                            { name: t('brazil'), value: 'brazil' },
                            { name: t('canada'), value: 'canada' },
                            { name: t('chad'), value: 'chad' },
                            { name: t('china'), value: 'china' },
                            { name: t('france'), value: 'france' },
                            { name: t('germany'), value: 'germany' },
                            { name: t('ghana'), value: 'ghana' },
                            { name: t('hongKong'), value: 'hongKong' },
                            { name: t('india'), value: 'india' },
                            { name: t('indonesia'), value: 'indonesia' },
                            { name: t('iran'), value: 'iran' },
                            { name: t('iraq'), value: 'iraq' },
                            { name: t('italy'), value: 'italy' },
                            { name: t('kenya'), value: 'kenya' },
                            { name: t('lebanon'), value: 'lebanon' },
                            { name: t('libya'), value: 'libya' },
                            { name: t('malaysia'), value: 'malaysia' },
                            { name: t('morocco'), value: 'morocco' },
                            { name: t('netherlands'), value: 'netherlands' },
                            { name: t('nigeria'), value: 'nigeria' },
                            { name: t('pakistan'), value: 'pakistan' },
                            { name: t('philippines'), value: 'philippines' },
                            { name: t('poland'), value: 'poland' },
                            { name: t('russia'), value: 'russia' },
                            { name: t('singapore'), value: 'singapore' },
                            { name: t('southAfrica'), value: 'southAfrica' },
                            { name: t('southSudan'), value: 'southSudan' },
                            { name: t('spain'), value: 'spain' },
                            { name: t('sudan'), value: 'sudan' },
                            { name: t('syria'), value: 'syria' },
                            { name: t('thailand'), value: 'thailand' },
                            { name: t('turkey'), value: 'turkey' },
                            { name: t('tunisia'), value: 'tunisia' },
                            { name: t('ukraine'), value: 'ukraine' },
                            { name: t('uae'), value: 'uae' },
                            { name: t('uk'), value: 'uk' },
                            { name: t('us'), value: 'us' },
                            { name: t('vietnam'), value: 'vietnam' },
                            { name: t('yemen'), value: 'yemen' }
                        ].map((country) => (
                            <Badge
                                className="cursor-pointer"
                                key={country.value}
                                variant={filters.countries.includes(country.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("countries", country.value)}
                            >
                                {country.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Payment methods  */}
            <AccordionItem value="paymentMethods" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('paymentMethods')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('alipay'), value: 'alipay' },
                            { name: t('americanExpress'), value: 'americanExpress' },
                            { name: t('applePay'), value: 'applePay' },
                            { name: t('bankTransfer'), value: 'bankTransfer' },
                            { name: t('creditDebitCard'), value: 'creditDebitCard' },
                            { name: t('crypto'), value: 'crypto' },
                            { name: t('googlePay'), value: 'googlePay' },
                            { name: t('neteller'), value: 'neteller' },
                            { name: t('paypal'), value: 'paypal' },
                            { name: t('skrill'), value: 'skrill' },
                            { name: t('visa'), value: 'visa' },
                            { name: t('wise'), value: 'wise' }
                        ].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method.value}
                                variant={filters.paymentMethods.includes(method.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("paymentMethods", method.value)}
                            >
                                {method.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Payout methods  */}
            <AccordionItem value="payoutMethods" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('payoutMethods')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('bankTransfer'), value: 'bankTransfer' },
                            { name: t('crypto'), value: 'crypto' },
                            { name: t('mastercard'), value: 'mastercard' },
                            { name: t('neteller'), value: 'neteller' },
                            { name: t('paypal'), value: 'paypal' },
                            { name: t('riseworks'), value: 'riseworks' },
                            { name: t('skrill'), value: 'skrill' },
                            { name: t('wise'), value: 'wise' }
                        ].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method.value}
                                variant={filters.payoutMethods.includes(method.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("payoutMethods", method.value)}
                            >
                                {method.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* drawdown  */}
            <AccordionItem value="drawdown" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('drawdown')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('balanceBased'), value: 'balanceBased' },
                            { name: t('equityBased'), value: 'equityBased' },
                            { name: t('trailingEod'), value: 'trailingEod' },
                            { name: t('trailingIntraday'), value: 'trailingIntraday' },
                            { name: t('smartDd'), value: 'smartDd' }
                        ].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method.value}
                                variant={filters.drawdown.includes(method.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("drawdown", method.value)}
                            >
                                {method.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* otherFeatures  */}
            <AccordionItem value="otherFeatures" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('otherFeatures')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('expertAdvisor'), value: 'expertAdvisor' },
                            { name: t('newsTrading'), value: 'newsTrading' },
                            { name: t('overnightHolding'), value: 'overnightHolding' },
                            { name: t('weekendHolding'), value: 'weekendHolding' },
                            { name: t('swapFreeAccount'), value: 'swapFreeAccount' },
                            { name: t('tradeCopying'), value: 'tradeCopying' }
                        ].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method.value}
                                variant={filters.otherFeatures.includes(method.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("otherFeatures", method.value)}
                            >
                                {method.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Years in Operation */}
            <AccordionItem value="yearsInOperation" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('yearsInOperation')}
                </AccordionTrigger>
                <AccordionContent>
                    <CustomSlider
                        max={10}
                        min={0}
                        name="yearsInOperation"
                    />
                </AccordionContent>
            </AccordionItem>

            {/* Assets */}
            <AccordionItem value="assets" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('assets')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('fx'), value: 'fx' },
                            { name: t('energy'), value: 'energy' },
                            { name: t('stocks'), value: 'stocks' },
                            { name: t('crypto'), value: 'crypto' },
                            { name: t('indices'), value: 'indices' },
                            { name: t('otherCommodities'), value: 'otherCommodities' },
                            { name: t('metals'), value: 'metals' }
                        ].map((asset) => (
                            <Badge
                                className="cursor-pointer"
                                key={asset.value}
                                variant={filters.assets.includes(asset.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("assets", asset.value)}
                            >
                                {asset.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Platforms */}
            <AccordionItem value="platforms" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('platforms')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('bookmap'), value: 'bookmap' },
                            { name: t('cTrader'), value: 'cTrader' },
                            { name: t('dxTrade'), value: 'dxTrade' },
                            { name: t('matchTrader'), value: 'matchTrader' },
                            { name: t('mt4'), value: 'mt4' },
                            { name: t('mt5'), value: 'mt5' },
                            { name: t('ninjaTrader'), value: 'ninjaTrader' },
                            { name: t('projectX'), value: 'projectX' },
                            { name: t('quantower'), value: 'quantower' },
                            { name: t('rithmic'), value: 'rithmic' },
                            { name: t('topstepX'), value: 'topstepX' },
                            { name: t('tradingview'), value: 'tradingview' },
                            { name: t('tradovate'), value: 'tradovate' }
                        ].map((platform) => (
                            <Badge
                                key={platform.value}
                                variant={filters.platforms.includes(platform.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("platforms", platform.value)}
                                className="cursor-pointer"
                            >
                                {platform.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Program Type */}
            <AccordionItem value="programType" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('programType')}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: t('instant'), value: 'instant' },
                            { name: t('oneStep'), value: 'oneStep' },
                            { name: t('twoStep'), value: 'twoStep' },
                            { name: t('threeStep'), value: 'threeStep' },
                            { name: t('fourStep'), value: 'fourStep' }
                        ].map((type) => (
                            <Badge
                                className="cursor-pointer"
                                key={type.value}
                                variant={filters.programType.includes(type.value) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("programType", type.value)}
                            >
                                {type.name}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Max Allocation */}
            <AccordionItem value="maxAllocation" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {t('maxAllocation')}
                </AccordionTrigger>
                <AccordionContent>
                    <CustomSlider
                        max={6000000}
                        min={100000}
                        name="maxAllocation"
                    />
                </AccordionContent>
            </AccordionItem>
        </Accordion>

        <Button
            variant="link"
            className="w-full text-success hover:bg-transparent"
            onClick={resetFilters}
        >
            {t('resetFilter')}
        </Button>
    </>

    const handleSetCategory = () => {
        handleSetSearchParams({ filterOpen: '' }, searchParams, router)
    }
    
    return (
        <>
            <div className={cn('w-sm hidden lg:block pr-8 transition-all duration-300 space-y-4 rounded-lg bg-background text-white overflow-hidden', !filterOpen && 'w-0 pr-0')}>
                {items}
            </div>
            {
                isMobile && <Dialog open={filterOpen} onOpenChange={handleSetCategory}>
                    <DialogContent
                        className="max-w-full! h-full p-4 overflow-auto bg-background text-white lg:hidden flex justify-center items-center"
                    >
                        <div className="w-full max-w-md max-h-[90vh] overflow-auto">
                            {items}
                        </div>
                    </DialogContent>
                </Dialog>
            }
        </>
    )
}