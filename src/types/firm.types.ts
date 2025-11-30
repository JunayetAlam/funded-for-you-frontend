import { Offer } from "@/redux/api/offerApi";

export interface PropFirm_T {
  id: string;
  affiliateLink: string;
  title: string;
  logoUrl: string;
  slug: string;
  ceo: string;
  dateEstablished: string;
  yearsInOperation: number;
  offers: {
    code: string;
    description: string;
    offerPercentage: number;
  };
  brokers: Broker[];
  platforms: any[];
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
  platforms: any[];
  payoutMethods: PayoutMethod[];
  offerPercentage: any;
  typeOfInstruments: string[];
  countries: string[];
  leverages: any[];
  maxAllocation: number;
  country: string;
  firmRules: any[];
  commissions: any[];
  instrumentType: any[];
  privacyPolicy: string;
  firmType: string;
  restrictedCountries: string[];
  spreads: any[];
  programTypes: string[];
  assets: string[];
  paymentMethods: PaymentMethod[];
  offers: Offer[];
};
