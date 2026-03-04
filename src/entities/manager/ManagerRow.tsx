import type {TableRow} from "../../shared/types/dashboard.types.ts";
import {ManagerNameCell} from "./ui/ManagerNameCell.tsx";
import {LabelsCell} from "./ui/LabelsCell.tsx";
import {MonthDataCell} from "./ui/MonthDataCell.tsx";
import {NoDataCell} from "../../shared/ui/NoDataCell.tsx";
import {DotsCell} from "../../shared/ui/DotsCell.tsx";

interface Props {
    row: TableRow;
    visibleIndexes: number[];
}

export const ManagerRow: React.FC<Props> = ({ row, visibleIndexes }) => (
    <tr className="bg-white">
        <ManagerNameCell row={row} />
        <LabelsCell />

        {visibleIndexes.map((mIdx) => {
            const month = row.months[mIdx];
            return month ? (
                <MonthDataCell key={mIdx} month={month} />
            ) : (
                <NoDataCell key={mIdx} />
            );
        })}

        <DotsCell />
    </tr>
);
