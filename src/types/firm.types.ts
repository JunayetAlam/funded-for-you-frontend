import { Offer } from "@/redux/api/offerApi";
import { Platform } from "./platform.type";

export interface PropFirm_T {
  id: string;
  affiliateLink: string;
  title: string;
  logoUrl: string;
  slug: string;
  ceo: string;
  dateEstablished: string;
  yearsInOperation: number;
  offers: Offer[];
  brokers: Broker[];
  platforms: Platform[];
  offerPercentage: any;
  offerCode: any;
  paymentMethods: PaymentMethod[];
  payoutMethods: PayoutMethod[];
  typeOfInstruments: string[];
  countries: string[];
  leverages: any[];
  maxAllocation: number;
  assets: any[];
  country: string;
}

export interface Broker {
  id: string;
  title: string;
  logoUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentMethod {
  id: string;
  title: string;
  logoUrl: string;
}

export interface PayoutMethod {
  id: string;
  title: string;
  logoUrl: string;
  createdAt: string;
  updatedAt: string;
}

export type SinglePropFirm = {
  id: string;
  affiliateLink: string;
  title: string;
  logoUrl: string;
  slug: string;
  ceo: string;
  dateEstablished: string;
  yearsInOperation: number;
  brokers: Broker[];
  platforms: Platform[];
  payoutMethods: PayoutMethod[];
  offerPercentage: any;
  offerCode: any;
  typeOfInstruments: string[];
  countries: string[];
  leverages: LeverageItem[];
  maxAllocation: number;
  country: string;
  firmRules: string;
  commissions: any[];
  instrumentType: any[];
  payoutPolicy: string;
  consistencyRules: string;
  firmType: string;
  restrictedCountries: string[];
  spreads: any[];
  programTypes: string[];
  assets: string[];
  paymentMethods: PaymentMethod[];
  drawDowns: string[];
  offers: Offer[];
  count: {
    offers: number;
    challenges: number;
    announcements: number;
  };
};

export type Leverage = {
  assets: string;
  step1Min: string;
  step1Limit: string;
  step2Min: string;
  step2Limit: string;
  step3Min: string;
  step3Limit: string;
  step4Min: string;
  step4Limit: string;
  instantMin: string;
  instantLimit: string;
  commission: string;
};
export type LeverageItem = {
  assets: string;
  step1Min: number;
  step1Limit: number;
  step2Min: number;
  step2Limit: number;
  step3Min: number;
  step3Limit: number;
  step4Min: number;
  step4Limit: number;
  instantMin: number;
  instantLimit: number;
  commission: number;
};
