"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, Plus, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { useStore } from "@/lib/store"
import { useTranslation } from "@/lib/translations"

export function MobileNav() {
  const pathname = usePathname()
  const { language } = useStore()
  const t = useTranslation(language)

  const navItems = [
    {
      href: "/",
      icon: Home,
      label: t("home"),
      active: pathname === "/",
    },
    {
      href: "/create",
      icon: Plus,
      label: t("createNew"),
      active: pathname === "/create",
    },
    {
      href: "/settings",
      icon: Settings,
      label: t("settings"),
      active: pathname === "/settings",
    },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-strong border-t safe-area-bottom">
      <div className="flex items-center justify-around px-4 py-3">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                item.active
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <Icon className={cn("w-6 h-6", item.active && "scale-110")} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
