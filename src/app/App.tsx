import { useEffect, useState } from 'react';
import type {ApiData} from "../shared/types/dashboard.types.ts";
import {useMonthNavigation} from "../features/month-navigation/model/useMonthNavigation";
import {DashboardTable} from "../widgets/dashboard-table/DashboardTable";
import {Header} from "../widgets/header/Header";
import {DashboardNavigation} from "../features/dashboard-navigation/DashboardNavigation.tsx";
import {fetchDashboardData} from "../shared/api/dashboard.api.ts";
import {SubheaderNavigation} from "../widgets/subheader-navigation/SubheaderNavigation.tsx";
import {PageHeader} from "../features/page-header/PageHeader.tsx";
import {TabNavigation} from "../features/tab-navigation/TabNavigation.tsx";

const App = () => {
    const [data, setData] = useState<ApiData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const {
        visibleIndexes,
        handlePrevious,
        handleNext,
    } = useMonthNavigation();

    useEffect(() => {
        fetchDashboardData()
            .then((json) => setData(json))
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex h-screen items-center justify-center text-[18px] font-medium text-[#202F55]">Загрузка данных...</div>;
    if (error || !data) return <div className="flex h-screen items-center justify-center text-[18px] font-medium text-[#D80027]">Ошибка</div>;

    return (
        <div className="relative mx-auto w-app-w h-app-h bg-white font-sans">
            <Header />
            <SubheaderNavigation />

            <main className="pt-25.25">
                <PageHeader title="Affiliate manager" />
                <TabNavigation activeTab="Plan" />
                <DashboardNavigation handlePrevious={handlePrevious} handleNext={handleNext} />
                <DashboardTable
                    data={data}
                    visibleIndexes={visibleIndexes}
                />
            </main>
        </div>
    );
};

export default App;
