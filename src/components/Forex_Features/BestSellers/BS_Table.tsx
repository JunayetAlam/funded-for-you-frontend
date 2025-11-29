import { Pagination } from "@/components/Global/Pagination";
import { companyDummyData } from "@/data";
import { PropFirm_T } from "@/types/firm.types";
import BS_Row from "./BS_Row";

export default function BS_Table() {
  return (
    <div className="space-y-8">
      {companyDummyData.map((item, idx) => (
        <BS_Row company={item as unknown as PropFirm_T} key={idx} />
      ))}
      <Pagination totalPages={5} />
    </div>
  );
}
