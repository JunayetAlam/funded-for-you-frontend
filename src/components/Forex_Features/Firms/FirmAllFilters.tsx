"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { useEffect, useState } from "react"
import CustomSlider from "@/components/Global/CustomSlider"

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
    const [isMobile, setIsMobile] = useState(false)
    const searchParams = useSearchParams()
    const router = useRouter()
    const filterOpen = searchParams.get('filterOpen') === 'true' ? true : false;
    // Parse values from searchParams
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

    // const getRank = () => {
    //     const rank = searchParams.get("rank")
    //     return rank ? (rank.split(',') || []).map((item: string) => Number(item)) : [1, 5]
    // }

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
        // rank: getRank(),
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
                    Type Of Firm
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {["CFD", "Crypto Only", "Stocks Only"].map((type) => (
                            <Badge
                                key={type}
                                className="cursor-pointer"
                                variant={filters.typeOfFirm.includes(type) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("typeOfFirm", type)}

                            >
                                {type}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>


            {/* Rank */}
            {/* <AccordionItem value="rank" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Rank
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                    <Slider
                        value={filters.rank}
                        onValueChange={(value) => updateFilter("rank", value.join(','))}
                        min={1}
                        max={5}
                        step={1}
                        className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                        <span>{filters.rank[0]}</span>
                        <span>{filters.rank[1]}</span>
                    </div>
                </AccordionContent>
            </AccordionItem> */}

            {/* Countries */}
            <AccordionItem value="countries" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Countries
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <p className="text-xs text-gray-400 mb-3">
                        Countries supported by firms (Certain restrictions apply for specific challenges)
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Afghanistan", "Algeria", "Argentina", "Australia", "Brazil", "Canada", "Chad", "China", "France", "Germany", "Ghana", "Hong Kong", "India", "Indonesia", "Iran", "Iraq", "Italy", "Kenya", "Lebanon", "Libya", "Malaysia", "Morocco", "Netherlands", "Nigeria", "Pakistan", "Philippines", "Poland", "Russia", "Singapore", "South Africa", "South Sudan", "Spain", "Sudan", "Syria", "Thailand", "Turkey", "Tunisia", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Vietnam", "Yemen"].map((country) => (
                            <Badge
                                className="cursor-pointer"
                                key={country}
                                variant={filters.countries.includes(country) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("countries", country)}

                            >
                                {country}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>
            {/* Payment methods  */}
            <AccordionItem value="paymentMethods" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Payment Methods
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    {/* <p className="text-xs text-gray-400 mb-3">
                        Countries supported by firms (Certain restrictions apply for specific challenges)
                    </p> */}
                    <div className="flex flex-wrap gap-2">
                        {["Alipay", "American Express", "Apple Pay", "Bank Transfer", "Credit/Debit Card", "Crypto", "Google Pay", "Neteller", "Paypal", "Skrill", "VISA", "Wise"].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method}
                                variant={filters.paymentMethods.includes(method) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("paymentMethods", method)}

                            >
                                {method}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Payout methods  */}
            <AccordionItem value="payoutMethods" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Payout Methods
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    {/* <p className="text-xs text-gray-400 mb-3">
                        Countries supported by firms (Certain restrictions apply for specific challenges)
                    </p> */}
                    <div className="flex flex-wrap gap-2">
                        {["Bank Transfer","Crypto","Mastercard","Neteller","Paypal","Riseworks","Skrill","Wise"].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method}
                                variant={filters.payoutMethods.includes(method) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("payoutMethods", method)}

                            >
                                {method}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* drawdown  */}
            <AccordionItem value="drawdown" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Drawdown
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    {/* <p className="text-xs text-gray-400 mb-3">
                        Countries supported by firms (Certain restrictions apply for specific challenges)
                    </p> */}
                    <div className="flex flex-wrap gap-2">
                        {["Balance Based","Equity Based","Trailing EOD","Trailing Intraday","Smart DD"].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method}
                                variant={filters.drawdown.includes(method) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("drawdown", method)}

                            >
                                {method}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* otherFeatures  */}
            <AccordionItem value="otherFeatures" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Other Features
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    {/* <p className="text-xs text-gray-400 mb-3">
                        Countries supported by firms (Certain restrictions apply for specific challenges)
                    </p> */}
                    <div className="flex flex-wrap gap-2">
                        {["Expert Advisor","News Trading","Overnight Holding","Weekend Holding","Swap Free Account","Trade Copying"].map((method) => (
                            <Badge
                                className="cursor-pointer"
                                key={method}
                                variant={filters.otherFeatures.includes(method) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("otherFeatures", method)}

                            >
                                {method}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Years in Operation */}
            <AccordionItem value="yearsInOperation" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Years in Operation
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
                    Assets
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {["FX", "Energy", "Stocks", "Crypto", "Indices", "Other Commodities", "Metals"].map((asset) => (
                            <Badge
                                className="cursor-pointer"
                                key={asset}
                                variant={filters.assets.includes(asset) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("assets", asset)}

                            >
                                {asset}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Platforms */}
            <AccordionItem value="platforms" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Platforms
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {["Bookmap", "cTrader", "DXTrade", "Match Trader", "MT4", "MT5", "NinjaTrader", "ProjectX", "Quantower", "Rithmic", "TopstepX", "Tradingview", "Tradovate"].map((platform) => (
                            <Badge
                                key={platform}
                                variant={filters.platforms.includes(platform) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("platforms", platform)}
                                className="cursor-pointer"
                            >
                                {platform}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Program Type */}
            <AccordionItem value="programType" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Program Type
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                        {["Instant", "1 Step", "2 Step", "3 Step", "4 Step"].map((type) => (
                            <Badge
                                className="cursor-pointer"
                                key={type}
                                variant={filters.programType.includes(type) ? "defaultBH" : "outline"}
                                onClick={() => toggleMultiSelect("programType", type)}

                            >
                                {type}
                            </Badge>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>

            {/* Max Allocation */}
            <AccordionItem value="maxAllocation" className="border-gray-800">
                <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    Max Allocation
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

        {/* Reset Filter Button */}
        <Button
            variant="link"
            className="w-full text-success hover:bg-transparent"
            onClick={resetFilters}
        >
            Reset filter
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

                        <div className="w-full max-w-md">
                            {items}
                        </div>

                    </DialogContent>
                </Dialog>
            }
        </>
    )
}




// ["MT5", "cTrader", "Match Trader", "TradeLocker", "DXTrade", "MT4", "TradingView", "Breakout Terminal", "BrightFunded Platform (DxTrade)", "Bybit", "CFT Platform", "Platform 5", "ThinkTrader", "TraderEvolution", "Volumetrica FX"]