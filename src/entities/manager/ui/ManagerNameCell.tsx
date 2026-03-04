import type { TableRow } from "../../../shared/types/dashboard.types.ts";

interface Props {
    row: TableRow;
}

export const ManagerNameCell: React.FC<Props> = ({ row }) => (
    <td className="border-[1.5px] border-[#D6E3EC] px-6 py-6 align-middle">
        <span className="text-[16px] font-medium text-[#202F55]">
          {row.adminName}
        </span>
    </td>
);
