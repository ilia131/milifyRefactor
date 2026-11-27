"use client";

import Logo from "@/shared/Logo/Logo";
import { useLanguage } from "@/i18n/LanguageProvider";

const LoginHeader = () => {
  const { t } = useLanguage();

  return (
    <header className="flex flex-col items-center gap-3">
      <Logo size={48} />
      <h1 className="text-[rgba(255,255,255,0.9)] font-extrabold text-[43px] text-center max-[360px]:text-[37px]">
        {t("login.welcomeBack")}
      </h1>
    </header>
  );
};

export default LoginHeader;