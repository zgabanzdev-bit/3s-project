import {Logo} from "./ui/Logo.tsx";
import {MainNav} from "./ui/MainNav.tsx";
import {BalanceButton} from "./ui/BalanceButton.tsx";
import {NotificationBadge} from "./ui/NotificationBadge.tsx";
import {ProfileButton} from "./ui/ProfileButton.tsx";
import {LanguageButton} from "./ui/LanguageButton.tsx";

export const Header = () => {
    return (
        <header className="absolute left-0 top-0 h-[80px] w-full bg-[#202F55]">
            <div className="flex h-full items-center px-10">
                <Logo />
                <MainNav />
                <div className="ml-auto flex items-center gap-15">
                    <BalanceButton />
                    <NotificationBadge />
                    <ProfileButton />
                    <LanguageButton />
                </div>
            </div>
        </header>
    );
};
