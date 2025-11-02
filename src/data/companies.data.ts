import defaultCompanyImg from '@/assets/companyIcon.png';
import { StaticImageData } from 'next/image';
import platformImage from '@/assets/platform.png'
export type TDummyCompany = {
    id: number;
    name: string;
    country: string;
    yearsInOperation: number;
    assets: string[];
    maxAllocation: number;
    discount: number;
    image: StaticImageData;
    platforms: StaticImageData[];
};

export const companyDummyData: TDummyCompany[] = [
    {
        id: 1,
        name: 'Alpha Futures',
        country: 'US',
        yearsInOperation: 8,
        assets: ['Futures', 'Commodities'],
        maxAllocation: 450000,
        discount: 10,
        image: defaultCompanyImg,
        platforms: [platformImage],
    },
    {
        id: 2,
        name: 'Beta Investments',
        country: 'UK',
        yearsInOperation: 7,
        assets: ['Stocks', 'Indices'],
        maxAllocation: 420000,
        discount: 12,
        image: defaultCompanyImg,
        platforms: [platformImage, platformImage],
    },
    {
        id: 3,
        name: 'Gamma Traders',
        country: 'US',
        yearsInOperation: 9,
        assets: ['Crypto', 'Futures'],
        maxAllocation: 500000,
        discount: 8,
        image: defaultCompanyImg,
        platforms: [platformImage, platformImage],
    },
    {
        id: 4,
        name: 'Delta Capital',
        country: 'UK',
        yearsInOperation: 2,
        assets: ['Commodities'],
        maxAllocation: 300000,
        discount: 15,
        image: defaultCompanyImg,
        platforms: [platformImage, platformImage, platformImage, platformImage, platformImage, platformImage],
    },
    {
        id: 5,
        name: 'Epsilon Markets',
        country: 'US',
        yearsInOperation: 6,
        assets: ['Forex', 'Indices'],
        maxAllocation: 380000,
        discount: 10,
        image: defaultCompanyImg,
        platforms: [platformImage],
    },
    {
        id: 6,
        name: 'Zeta Finance',
        country: 'UK',
        yearsInOperation: 8,
        assets: ['Futures', 'Stocks'],
        maxAllocation: 470000,
        discount: 9,
        image: defaultCompanyImg,
        platforms: [platformImage],
    },
    {
        id: 7,
        name: 'Omega Investments',
        country: 'US',
        yearsInOperation: 7,
        assets: ['Crypto', 'Forex'],
        maxAllocation: 440000,
        discount: 11,
        image: defaultCompanyImg,
        platforms: [platformImage,platformImage,platformImage],
    },
    {
        id: 8,
        name: 'Sigma Partners',
        country: 'UK',
        yearsInOperation: 6,
        assets: ['Commodities', 'Stocks'],
        maxAllocation: 390000,
        discount: 13,
        image: defaultCompanyImg,
        platforms: [platformImage],
    },
    {
        id: 9,
        name: 'Nova Capital',
        country: 'US',
        yearsInOperation: 8,
        assets: ['Futures', 'Crypto'],
        maxAllocation: 460000,
        discount: 10,
        image: defaultCompanyImg,
        platforms: [platformImage],
    },
    {
        id: 10,
        name: 'Prime Holdings',
        country: 'UK',
        yearsInOperation: 5,
        assets: ['Stocks', 'Indices'],
        maxAllocation: 400000,
        discount: 12,
        image: defaultCompanyImg,
        platforms: [platformImage],
    },
];
