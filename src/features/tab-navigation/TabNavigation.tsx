interface TabNavigationProps {
    activeTab: 'Scheme' | 'Plan' | 'Payment';
}

type TabType = 'Scheme' | 'Plan' | 'Payment';

export const TabNavigation = ({ activeTab }: TabNavigationProps) => {
    const tabs: TabType[] = ['Scheme', 'Plan', 'Payment'];

    return (
        <div className="mt-12 border-b border-[#DFE7F0]">
            <div className="flex gap-8 text-[16px] leading-5 tracking-[0.01em] px-10">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        className={`relative pb-3 ${
                            activeTab === tab
                                ? 'text-[#202F55] font-medium'
                                : 'text-[#B2BBC2]'
                        }`}
                    >
                        {tab}
                        {activeTab === tab && (
                            <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-[#202F55]" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};
