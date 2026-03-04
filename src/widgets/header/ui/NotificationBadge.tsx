export const NotificationBadge = () => (
    <div className="flex items-center gap-2">
        <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
            <path
                d="M6 0.5C3.5 0.5 1.5 2.5 1.5 5V7.5L0 9V10H12V9L10.5 7.5V5C10.5 2.5 8.5 0.5 6 0.5ZM7 11H5C5 11.55 5.45 12 6 12C6.55 12 7 11.55 7 11Z"
                fill="#40F3F7"
            />
        </svg>
        <span className="text-[18px] font-medium leading-4.5 tracking-[0.01em] text-white">
      8
    </span>
    </div>
);
