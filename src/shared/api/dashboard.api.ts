import type {ApiData} from "../types/dashboard.types.ts";

export const fetchDashboardData = async (): Promise<ApiData> => {
    const response = await fetch('https://3snet.co/js_test/api.json');
    if (!response.ok) {
        throw new Error('Ошибка загрузки данных');
    }
    const json = await response.json();
    return json.data;
};

