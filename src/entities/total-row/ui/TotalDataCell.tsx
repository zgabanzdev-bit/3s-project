import type {TotalItem} from "../../../shared/types/dashboard.types.ts";
import {formatCurrency} from "../../../shared/utils/formatCurrency.ts";

interface Props {
    total: TotalItem;
}

export const TotalDataCell: React.FC<Props> = ({ total }) => (
    <td className="border-[1.5px] border-[#D6E3EC] p-0 align-top">
        <div className="split-content">
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#4F669D]">
                {formatCurrency(total.plan.income)}
            </div>
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#B2BBC2]">
                {formatCurrency(total.fact.income)}
            </div>
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#4F669D]">
                {total.plan.activePartners}
            </div>
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#B2BBC2]">
                {total.fact.activePartners}
            </div>
        </div>
    </td>
);
