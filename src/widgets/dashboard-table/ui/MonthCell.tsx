import {MONTHS} from "../../../shared/utils/months.ts";

interface MonthCellProps {
    monthIdx: number;
}

export const MonthCell: React.FC<MonthCellProps> = ({ monthIdx }) => (
    <th
        className="min-w-30 border-x-[1.5px] border-t-[1.5px] border-b-0 border-[#D6E3EC] align-top text-left text-[16px] font-normal leading-5 tracking-[0.01em] text-[#b2bbc2] bg-[#F8FAFC]"
    >
        <div className="flex flex-col gap-2.5 px-7 py-3">
            <div className="mb-1 text-[16px] font-normal leading-5 tracking-[0.01em] text-[#202F55]">
                {MONTHS[monthIdx]}
            </div>
            <div className="grid grid-cols-2 gap-x-15">
                <span className="text-[12px] leading-4 text-[#b2bbc2]">Plan:</span>
                <span className="text-[12px] leading-4 text-[#b2bbc2]">Fact:</span>
            </div>
        </div>
    </th>
);
