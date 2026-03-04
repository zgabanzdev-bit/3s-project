import { EmptyHeaderCell } from './ui/EmptyHeaderCell';
import { MonthCell } from './ui/MonthCell';

interface Props {
    visibleIndexes: number[];
}

export const MonthHeader: React.FC<Props> = ({ visibleIndexes }) => (
    <tr>
        <EmptyHeaderCell width="w-45" />
        <EmptyHeaderCell width="w-37.5" />

        {visibleIndexes.map((monthIdx) => (
            <MonthCell key={monthIdx} monthIdx={monthIdx} />
        ))}

        <EmptyHeaderCell width="w-15" />
    </tr>
);
