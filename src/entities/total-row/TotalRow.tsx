import type {TotalItem} from "../../shared/types/dashboard.types.ts";
import {TotalNameCell} from "./ui/TotalNameCell.tsx";
import {TotalDataCell} from "./ui/TotalDataCell.tsx";
import {TotalLabelsCell} from "./ui/TotalLabelsCell.tsx";
import {NoDataCell} from "../../shared/ui/NoDataCell.tsx";
import {DotsCell} from "../../shared/ui/DotsCell.tsx";

interface Props {
    totals: TotalItem[];
    visibleIndexes: number[];
}

export const TotalRow: React.FC<Props> = ({ totals, visibleIndexes }) => (
    <tr className="bg-white">
        <TotalNameCell />
        <TotalLabelsCell />

        {visibleIndexes.map((mIdx) => {
            const total = totals[mIdx];
            return total ? (
                <TotalDataCell key={mIdx} total={total} />
            ) : (
                <NoDataCell key={mIdx} />
            );
        })}

        <DotsCell />
    </tr>
);
