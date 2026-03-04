export interface FactPlan {
    income: number;
    activePartners: number;
}

export interface TotalItem {
    fact: FactPlan;
    plan: FactPlan;
}

export interface MonthItem {
    income?: number;
    activePartners?: number;
    plan: FactPlan;
    fact: FactPlan;
}

export interface TableRow {
    id: number;
    adminId: number;
    adminName: string;
    months: MonthItem[];
    year: number;
}

export interface ApiData {
    total: TotalItem[];
    table: TableRow[];
}
