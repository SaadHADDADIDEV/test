"use client"

import { useTranslation } from "react-i18next"
import { Languages } from "lucide-react"

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language === "ar" ? "fr" : "ar"
    i18n.changeLanguage(newLang)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:bg-white"
      aria-label="Switch language"
    >
      <Languages className="w-5 h-5 text-gray-700" />
      <span className="text-sm font-medium text-gray-700">{i18n.language === "ar" ? "FR" : "AR"}</span>
    </button>
  )
}
