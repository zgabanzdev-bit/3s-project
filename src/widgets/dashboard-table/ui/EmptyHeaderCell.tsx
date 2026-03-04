interface EmptyHeaderCellProps {
    width: string;
    text?: string;
}

export const EmptyHeaderCell: React.FC<EmptyHeaderCellProps> = ({ width, text }) => (
    <th
        className={`px-6 py-6 text-left text-[12px] font-medium tracking-[0.01em] text-[#4F669D] border-[1.5px] border-[#D6E3EC] bg-[#F8FAFC] ${width}`}
    >
        {text}
    </th>
);
