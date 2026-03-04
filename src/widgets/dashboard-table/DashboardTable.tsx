import type {ApiData} from "../../shared/types/dashboard.types.ts";
import {MonthHeader} from "./MonthHeader.tsx";
import { TotalRow } from '../../entities/total-row/TotalRow.tsx';
import { ManagerRow } from '../../entities/manager/ManagerRow.tsx';

interface Props {
    data: ApiData;
    visibleIndexes: number[];
}

export const DashboardTable: React.FC<Props> = ({ data, visibleIndexes }) => {
    const usersToShow = data.table.slice(0, 6);

    return (
        <div className="w-full overflow-x-auto">
            <div className="overflow-y-auto">
                <table className="w-full border-collapse table-fixed border-[1.5px] border-[#D6E3EC]">
                    <thead>
                    <MonthHeader visibleIndexes={visibleIndexes} />
                    </thead>
                    <tbody>
                    <TotalRow
                        totals={data.total}
                        visibleIndexes={visibleIndexes}
                    />
                    {usersToShow.map((row) => (
                        <ManagerRow
                            key={row.id}
                            row={row}
                            visibleIndexes={visibleIndexes}
                        />
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
