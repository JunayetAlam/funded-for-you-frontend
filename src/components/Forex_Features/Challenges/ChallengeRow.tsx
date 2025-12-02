import { TableCell, TableRow } from "@/components/ui/table";
import { formatCurrencyShort } from "@/lib/formatCurrencyShort ";
import { Button } from "@/components/ui/button";
import BatteryIndicator from "@/components/Global/BatteryIndecator";
import FirmCell from "../Firms/FirmCell";
import NumberByLanguage from "@/components/Global/NumberByLanguage";
import { TChallenge } from "@/types/Challenge ";
import { Edit, Trash } from "lucide-react";
import EditChallengeModal from "./EditChallengeModal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DeleteModal from "./DeleteChallengeModal";
import { useAppSelector } from "@/redux/store";
import { useCurrentUser } from "@/redux/authSlice";

export default function ChallengeRow({ challenge }: { challenge: TChallenge }) {
  const router = useRouter();

  const user = useAppSelector(useCurrentUser);
  const role = user?.role;
  const [openModal, setOpenModal] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  return (
    <>
      <TableRow className="font-semibold">
        <FirmCell
          company={{
            image: challenge?.firm?.logoUrl,
            name: challenge?.firm?.title,
            slug: challenge?.firm?.slug,
          }}
        />
        <TableCell>
          {formatCurrencyShort(challenge.accountSize, false)}
        </TableCell>
        <TableCell>{challenge?.steps}</TableCell>
        <TableCell>
          <NumberByLanguage percent>
            {challenge?.profitTarget?.join(", ")}
          </NumberByLanguage>
        </TableCell>
        <TableCell>
          <NumberByLanguage percent>{challenge?.dailyLoss}</NumberByLanguage>
        </TableCell>
        <TableCell>
          <NumberByLanguage percent>{challenge?.maxLoss}</NumberByLanguage>
        </TableCell>
        <TableCell>
          <BatteryIndicator percentage={challenge?.profitSplit} />
        </TableCell>
        <TableCell>{challenge?.payoutFrequency}</TableCell>
        <TableCell>
          <div className="flex gap-0.5 items-center">
            <p className="w-17">{formatCurrencyShort(challenge?.price)}</p>
            <Button>{"buy"}</Button>
          </div>
        </TableCell>
        {role === "SUPER_ADMIN" && (
          <TableCell className="flex gap-2">
            <Button
              onClick={() => {
                router.push(`?id=${challenge.id}`, { scroll: false });
                setOpenModal(true);
              }}
              variant="outline"
              className=" w-9 h-9"
              size={"icon"}
              linearClassName="w-max"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => {
                router.push(`?id=${challenge.id}`, { scroll: false });
                setIsDeleteModalOpen(true);
              }}
              variant="outline"
              className=" w-9 h-9"
              size={"icon"}
              linearClassName="w-max"
            >
              <Trash className="w-4 h-4" />
            </Button>
          </TableCell>
        )}
      </TableRow>

      <EditChallengeModal open={openModal} setOpen={setOpenModal} />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </>
  );
}
