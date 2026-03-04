import {MonthNavigation} from "../month-navigation/ui/MonthNavigation.tsx";

interface Props {
    handlePrevious: () => void;
    handleNext: () => void;
}

export const DashboardNavigation: React.FC<Props> = ({ handlePrevious, handleNext }) => {

    return (
        <div className="mt-12 mb-10 flex items-center justify-between">
            <button className="flex items-center gap-2 rounded-lg border border-[#DDDEDF] bg-white px-4 py-2 text-[16px] font-medium leading-5 tracking-[0.01em] text-[#4F669D]">
                <span>Year</span>
                <div>2025</div>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 10L4 6H12L8 10Z" fill="#4F669D" />
                </svg>
            </button>

            <div className="flex gap-6">
                <MonthNavigation handlePrevious={handlePrevious} handleNext={handleNext} />

                <button type="button" className="flex items-center gap-2 rounded-lg border border-[#DDDEDF] bg-[#202F55] px-4 py-2 text-[16px] font-medium leading-5 tracking-[0.01em] text-white" >
                    +
                    <div>Add plan</div>
                </button>
            </div>
        </div>
    );
}