/*
 * From Uiverse.io by esraaabdel-kareem - https://uiverse.io/esraaabdel-kareem/afraid-cougar-26
 * MIT License, Copyright (c) esraaabdel-kareem (Esraaelsayed)
 */
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import "../styles/coffee-loader.css";

export default function LoadingSpinner() {
  const { t } = useTranslation();

  // Render above the header and footer, outside the main stacking context.
  return createPortal(
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background" role="status">
      <div className="coffee-loader">
        <div className="coffee-loader__cup" aria-hidden="true">
          <div className="coffee-loader__handle" />
          <div className="coffee-loader__smoke" />
          <div className="coffee-loader__smoke" />
          <div className="coffee-loader__smoke" />
        </div>
        <div className="coffee-loader__label">{t("common.loading")}</div>
      </div>
    </div>,
    document.body,
  );
}
