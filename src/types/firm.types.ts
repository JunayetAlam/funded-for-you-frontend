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
