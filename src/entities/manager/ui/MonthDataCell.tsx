import { formatCurrency } from '../../../shared/utils/formatCurrency.ts';
import type { MonthItem } from "../../../shared/types/dashboard.types.ts";

interface Props {
    month: MonthItem;
}

export const MonthDataCell: React.FC<Props> = ({ month }) => (
    <td className="border-[1.5px] border-[#D6E3EC] p-0 align-top">
        <div className="split-content">
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#4F669D]">
                {formatCurrency(month.plan.income)}
            </div>
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#000000]">
                {formatCurrency(month.fact.income)}
            </div>
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#4F669D]">
                {month.plan.activePartners}
            </div>
            <div className="flex items-center justify-center px-2 text-[12px] font-medium text-[#000000]">
                {month.fact.activePartners}
            </div>
        </div>
    </td>
);
