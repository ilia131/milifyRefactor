"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Compass, Headphones, History, Library, Menu, Search, Sparkles, Users } from "lucide-react";
import BottomNav from "@/shared/BottomNav/BottomNav";
import MenuBar from "@/shared/MenuBar/MenuBar";
import Logo from "@/shared/Logo/Logo";
import MusicPlayerProvider from "@/shared/MusicPlayer/MusicPlayerProvider";
import MusicOptionsSheet from "@/shared/ui/BottomSheet/MusicOptionsSheet";
import PlaylistSelectorSheet from "@/components/Library/PlaylistSelectorSheet";
import { PlayerUIProvider } from "@/shared/MusicPlayer/context/playerUIContext";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { closeMenu, openMenu } from "@/redux/features/uiSlice";
import LanguageSwitcher from "@/shared/LanguageSwitcher/LanguageSwitcher";
import { useNavigationLoading } from "@/components/NavigationLoadingProvider/NavigationLoadingProvider";

const links = [
  { href: "/browse", label: "مرور موسیقی", icon: Headphones },
  { href: "/search", label: "جست‌وجو", icon: Search },
  { href: "/explore", label: "کاوش", icon: Compass },
  { href: "/artists", label: "هنرمندان", icon: Users },
  { href: "/library", label: "کتابخانه", icon: Library },
  { href: "/library/history", label: "پخش‌شده‌های اخیر", icon: History },
  { href: "/browse/trackpacks", label: "اشتراک ویژه", icon: Sparkles },
];

export default function RootClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isLoading, stopLoading } = useNavigationLoading();
  const authenticated = useAppSelector(state => state.auth.isAuthenticated);
  const isMenuOpen = useAppSelector(state => state.ui.isMenuOpen);
  const hasSong = useAppSelector(state => state.player.queue.length > 0);
  useEffect(() => stopLoading(), [pathname, stopLoading]);

  const authRoute = pathname.startsWith("/auth/") || pathname.startsWith("/reset-password") || pathname === "/google/callback";
  const adminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const legacyLanding = pathname === "/home";
  const fullShell = !authRoute && !adminRoute && !legacyLanding && pathname !== "/offline";
  const active = [...links].reverse().find(({ href }) => pathname === href || pathname.startsWith(href + "/"));

  return <PlayerUIProvider>
    {fullShell ? <div className="milify-shell">
      <a className="milify-skip" href="#main-content">رفتن به محتوای اصلی</a>
      <aside className="milify-sidebar">
        <Link href="/" className="milify-brand"><Logo size={42} decorative /><span>میلیفای</span></Link>
        <nav aria-label="منوی اصلی">{links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={active?.href === href ? "page" : undefined}><Icon size={19} />{label}</Link>
        ))}</nav>
        <Link href="/home" className="milify-support">ارتباط با میلیفای</Link>
      </aside>
      <div className="milify-main">
        <header className="milify-topbar">
          <Link href="/" className="milify-brand"><Logo size={32} decorative /><span>میلیفای</span></Link>
          <Link className="milify-quick-search" href="/search"><Search size={17} /> آهنگ یا هنرمند را پیدا کن</Link>
          <div className="milify-top-actions">
            <Link className="milify-premium-link" href="/browse/trackpacks"><Sparkles size={16} /> اشتراک ویژه</Link>
            {authenticated ? <>
              <Link className="milify-icon" href="/notifications" aria-label="اعلان‌ها"><Bell size={19} /></Link>
              <button className="milify-icon" type="button" aria-label="منوی حساب" onClick={() => dispatch(openMenu())}><Menu size={21} /></button>
            </> : <Link className="catalog-secondary" href="/auth/login">ورود</Link>}
          </div>
        </header>
        <div id="main-content" tabIndex={-1} className="milify-content">{children}</div>
      </div>
    </div> : <div className={authRoute ? "milify-auth" : "min-h-screen"}>{children}</div>}
    {hasSong && !authRoute && !adminRoute && <MusicPlayerProvider />}
    <MusicOptionsSheet />
    <PlaylistSelectorSheet />
    <MenuBar isOpen={isMenuOpen} onClose={() => dispatch(closeMenu())} />
    {fullShell && pathname !== "/library/LikedSongs/AddLikeSongs" && <div className="milify-mobile-nav"><BottomNav /></div>}
    {(authRoute || adminRoute) && <LanguageSwitcher />}
    {isLoading && <div className="milify-navigation-status" role="status"><span /> در حال بارگذاری</div>}
  </PlayerUIProvider>;
}
