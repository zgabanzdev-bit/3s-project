interface Props {
    handlePrevious: () => void;
    handleNext: () => void;
}

export const MonthNavigation: React.FC<Props> = ({ handlePrevious, handleNext }) => {
    return (
        <>
            <button type="button" onClick={handlePrevious} className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDDEDF] bg-white transition-all hover:border-[#202F55] hover:bg-[#F5F5F5] active:scale-95" >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M15 18L9 12L15 6" stroke="#202F55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <button type="button" onClick={handleNext} className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDDEDF] bg-white transition-all hover:border-[#202F55] hover:bg-[#F5F5F5] active:scale-95" >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18L15 12L9 6" stroke="#202F55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </>
    );
};
