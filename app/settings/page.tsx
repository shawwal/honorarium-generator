"use client"

import { useState } from "react"
import { useStore } from "@/lib/store"
import { useTranslation } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, SettingsIcon, Save, Check } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { MobileNav } from "@/components/mobile-nav"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { language, setLanguage, fees, updateFees } = useStore()
  const t = useTranslation(language)
  const { toast } = useToast()

  const [localFees, setLocalFees] = useState(fees)
  const [saved, setSaved] = useState(false)

  const handleFeeChange = (reportType: "morning" | "afternoon" | "joint", field: string, value: string) => {
    const numValue = Number.parseInt(value) || 0
    setLocalFees((prev) => ({
      ...prev,
      [reportType]: {
        ...prev[reportType],
        [field]: numValue,
      },
    }))
    setSaved(false)
  }

  const handleSave = () => {
    updateFees(localFees)
    setSaved(true)
    toast({
      title: t("settingsSaved"),
      description: language === "id" ? "Perubahan telah disimpan" : "Changes have been saved",
    })
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 pb-20 md:pb-0">
      {/* Header with frosted glass effect */}
      <header className="sticky top-0 z-40 glass-strong">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="md:block hidden">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <SettingsIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-lg md:text-xl font-bold text-balance">{t("settingsTitle")}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-12">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
          {/* Language Settings Card */}
          <Card className="glass shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl">{t("languageSettings")}</CardTitle>
              <CardDescription>
                {language === "id"
                  ? "Pilih bahasa yang akan digunakan dalam aplikasi"
                  : "Select the language to use in the application"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="language">{t("selectLanguage")}</Label>
                <Select value={language} onValueChange={(value: "id" | "en") => setLanguage(value)}>
                  <SelectTrigger id="language" className="bg-background/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass">
                    <SelectItem value="id">{t("indonesian")}</SelectItem>
                    <SelectItem value="en">{t("english")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Morning Class Fees Card */}
          <Card className="glass shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">{t("morningClassFees")}</CardTitle>
              <CardDescription>
                {language === "id"
                  ? "Atur nilai honorarium untuk kelas pagi"
                  : "Configure honorarium values for morning classes"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="morning-seminar">{t("seminarFee")}</Label>
                  <Input
                    id="morning-seminar"
                    type="number"
                    value={localFees.morning.seminar}
                    onChange={(e) => handleFeeChange("morning", "seminar", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="morning-supervisor1">{t("supervisor1Fee")}</Label>
                  <Input
                    id="morning-supervisor1"
                    type="number"
                    value={localFees.morning.supervisor1}
                    onChange={(e) => handleFeeChange("morning", "supervisor1", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="morning-supervisor2">{t("supervisor2Fee")}</Label>
                  <Input
                    id="morning-supervisor2"
                    type="number"
                    value={localFees.morning.supervisor2}
                    onChange={(e) => handleFeeChange("morning", "supervisor2", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="morning-examiner1">{t("examiner1Fee")}</Label>
                  <Input
                    id="morning-examiner1"
                    type="number"
                    value={localFees.morning.examiner1}
                    onChange={(e) => handleFeeChange("morning", "examiner1", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="morning-examiner2">{t("examiner2Fee")}</Label>
                  <Input
                    id="morning-examiner2"
                    type="number"
                    value={localFees.morning.examiner2}
                    onChange={(e) => handleFeeChange("morning", "examiner2", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Afternoon Class Fees Card */}
          <Card className="glass shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">{t("afternoonClassFees")}</CardTitle>
              <CardDescription>
                {language === "id"
                  ? "Atur nilai honorarium untuk kelas sore"
                  : "Configure honorarium values for afternoon classes"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="afternoon-seminar">{t("seminarFee")}</Label>
                  <Input
                    id="afternoon-seminar"
                    type="number"
                    value={localFees.afternoon.seminar}
                    onChange={(e) => handleFeeChange("afternoon", "seminar", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="afternoon-supervisor1">{t("supervisor1Fee")}</Label>
                  <Input
                    id="afternoon-supervisor1"
                    type="number"
                    value={localFees.afternoon.supervisor1}
                    onChange={(e) => handleFeeChange("afternoon", "supervisor1", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="afternoon-supervisor2">{t("supervisor2Fee")}</Label>
                  <Input
                    id="afternoon-supervisor2"
                    type="number"
                    value={localFees.afternoon.supervisor2}
                    onChange={(e) => handleFeeChange("afternoon", "supervisor2", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="afternoon-examiner1">{t("examiner1Fee")}</Label>
                  <Input
                    id="afternoon-examiner1"
                    type="number"
                    value={localFees.afternoon.examiner1}
                    onChange={(e) => handleFeeChange("afternoon", "examiner1", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="afternoon-examiner2">{t("examiner2Fee")}</Label>
                  <Input
                    id="afternoon-examiner2"
                    type="number"
                    value={localFees.afternoon.examiner2}
                    onChange={(e) => handleFeeChange("afternoon", "examiner2", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Joint Supervision Fees Card */}
          <Card className="glass shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">{t("jointSupervisionFees")}</CardTitle>
              <CardDescription>
                {language === "id"
                  ? "Atur nilai honorarium untuk bimbingan bersama"
                  : "Configure honorarium values for joint supervision"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="joint-seminar">{t("seminarFee")}</Label>
                  <Input
                    id="joint-seminar"
                    type="number"
                    value={localFees.joint.seminar}
                    onChange={(e) => handleFeeChange("joint", "seminar", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joint-supervisor1">{t("supervisor1Fee")}</Label>
                  <Input
                    id="joint-supervisor1"
                    type="number"
                    value={localFees.joint.supervisor1}
                    onChange={(e) => handleFeeChange("joint", "supervisor1", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joint-supervisor2">{t("supervisor2Fee")}</Label>
                  <Input
                    id="joint-supervisor2"
                    type="number"
                    value={localFees.joint.supervisor2}
                    onChange={(e) => handleFeeChange("joint", "supervisor2", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joint-supervisor3">{t("supervisor3Fee")}</Label>
                  <Input
                    id="joint-supervisor3"
                    type="number"
                    value={localFees.joint.supervisor3}
                    onChange={(e) => handleFeeChange("joint", "supervisor3", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joint-examiner1">{t("examiner1Fee")}</Label>
                  <Input
                    id="joint-examiner1"
                    type="number"
                    value={localFees.joint.examiner1}
                    onChange={(e) => handleFeeChange("joint", "examiner1", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joint-examiner2">{t("examiner2Fee")}</Label>
                  <Input
                    id="joint-examiner2"
                    type="number"
                    value={localFees.joint.examiner2}
                    onChange={(e) => handleFeeChange("joint", "examiner2", e.target.value)}
                    className="bg-background/50"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end sticky bottom-20 md:bottom-0 md:relative">
            <Button
              onClick={handleSave}
              size="lg"
              className="gap-2 shadow-lg hover:shadow-xl transition-all w-full md:w-auto"
            >
              {saved ? (
                <>
                  <Check className="w-5 h-5" />
                  {t("settingsSaved")}
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  {t("saveSettings")}
                </>
              )}
            </Button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav />
    </div>
  )
}
