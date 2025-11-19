import defaultCompanyImg from '@/assets/companyIcon.png';
import { StaticImageData } from 'next/image';

export type ChallengeType = {
    name: string;
    slug: string;
    image: StaticImageData;
    accountSize: number;
    steps: string;
    profitTarget: number;
    dailyLoss: number;
    maxLoss: number;
    profitSplit: number;
    payoutFreq: number;
    price: number;
};



export const challengeDummyData: ChallengeType[] = [
    {
        name: "Alpha Futures",
        slug: "alpha-futures",
        image: defaultCompanyImg,
        accountSize: 100000,
        steps: "1 Step",
        profitTarget: 9,
        dailyLoss: 8,
        maxLoss: 10,
        profitSplit: 80,
        payoutFreq: 5,
        price: 253.65
    },
    {
        name: "Beta Trading",
        slug: "beta-trading",
        image: defaultCompanyImg,
        accountSize: 50000,
        steps: "2 Step",
        profitTarget: 8,
        dailyLoss: 5,
        maxLoss: 10,
        profitSplit: 75,
        payoutFreq: 7,
        price: 149.99
    },
    {
        name: "Gamma Capital",
        slug: "gamma-capital",
        image: defaultCompanyImg,
        accountSize: 200000,
        steps: "1 Step",
        profitTarget: 10,
        dailyLoss: 10,
        maxLoss: 12,
        profitSplit: 85,
        payoutFreq: 3,
        price: 499.00
    },
    {
        name: "Delta Traders",
        slug: "delta-traders",
        image: defaultCompanyImg,
        accountSize: 25000,
        steps: "3 Step",
        profitTarget: 6,
        dailyLoss: 4,
        maxLoss: 8,
        profitSplit: 70,
        payoutFreq: 10,
        price: 89.00
    },
    {
        name: "Epsilon Markets",
        slug: "epsilon-markets",
        image: defaultCompanyImg,
        accountSize: 150000,
        steps: "2 Step",
        profitTarget: 9,
        dailyLoss: 7,
        maxLoss: 11,
        profitSplit: 80,
        payoutFreq: 5,
        price: 349.99
    },
    {
        name: "Zeta Fund",
        slug: "zeta-fund",
        image: defaultCompanyImg,
        accountSize: 75000,
        steps: "1 Step",
        profitTarget: 7,
        dailyLoss: 6,
        maxLoss: 9,
        profitSplit: 75,
        payoutFreq: 7,
        price: 199.00
    },
    {
        name: "Eta Securities",
        slug: "eta-securities",
        image: defaultCompanyImg,
        accountSize: 300000,
        steps: "1 Step",
        profitTarget: 12,
        dailyLoss: 12,
        maxLoss: 15,
        profitSplit: 90,
        payoutFreq: 2,
        price: 799.00
    },
    {
        name: "Theta Trading Co",
        slug: "theta-trading-co",
        image: defaultCompanyImg,
        accountSize: 50000,
        steps: "2 Step",
        profitTarget: 8,
        dailyLoss: 5,
        maxLoss: 10,
        profitSplit: 80,
        payoutFreq: 5,
        price: 129.99
    },
    {
        name: "Iota Investments",
        slug: "iota-investments",
        image: defaultCompanyImg,
        accountSize: 100000,
        steps: "3 Step",
        profitTarget: 7,
        dailyLoss: 5,
        maxLoss: 8,
        profitSplit: 70,
        payoutFreq: 14,
        price: 179.00
    },
    {
        name: "Kappa Partners",
        slug: "kappa-partners",
        image: defaultCompanyImg,
        accountSize: 250000,
        steps: "2 Step",
        profitTarget: 10,
        dailyLoss: 9,
        maxLoss: 12,
        profitSplit: 85,
        payoutFreq: 4,
        price: 599.99
    }
];