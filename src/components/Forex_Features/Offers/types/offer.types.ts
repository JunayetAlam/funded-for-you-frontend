import { StaticImageData } from "next/image";

export type Offer = {
  id: string;
  discountPercentage: number;
  companyName: string;
  companyImage: string | StaticImageData;
  code: string;
};
export interface OfferCardData {
  offer: Offer[];
}
