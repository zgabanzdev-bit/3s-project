interface PageHeaderProps {
    title: string;
}

export const PageHeader = ({ title }: PageHeaderProps) => (
    <h1 className="flex items-center text-[24px] font-bold mt-20 text-[#3B486A] gap-3">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
                d="M15 18L9 12L15 6"
                stroke="#202F55"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
        {title}
    </h1>
);
