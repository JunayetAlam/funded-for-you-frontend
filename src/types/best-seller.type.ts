import { FirmType_T } from "@/schema/firms.schema";
import { PropFirm_T } from "./firm.types";

export enum BestSellerTypeEnum {
  CRYPTO = "CRYPTO",
  STOCK = "STOCK",
}

export type BestSeller = {
  id: string;

  type?: BestSellerTypeEnum | null;

  weeklyRank: number;
  monthlyRank: number;
  rank: number;

  firmId: string;
  firm?: PropFirm_T;

  createdAt: Date;
  updatedAt: Date;
};
