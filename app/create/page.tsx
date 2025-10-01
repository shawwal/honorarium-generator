"use client"

import type React from "react"

import { useState } from "react"
import { useStore, type ReportType } from "@/lib/store"
import { useTranslation } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { MobileNav } from "@/components/mobile-nav"

export default function CreateReportPage() {
  const router = useRouter()
  const { language, addReport } = useStore()
  const t = useTranslation(language)

  const [studentName, setStudentName] = useState("")
  const [studentId, setStudentId] = useState("")
  const [reportType, setReportType] = useState<ReportType | "">("")
  const [roles, setRoles] = useState<Record<string, string>>({})

  const handleRoleChange = (role: string, name: string) => {
    setRoles((prev) => ({ ...prev, [role]: name }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!studentName || !studentId || !reportType) {
      alert(language === "id" ? "Mohon lengkapi semua field" : "Please fill in all fields")
      return
    }

    addReport({
      studentName,
      studentId,
      reportType: reportType as ReportType,
      roles,
    })

    router.push("/")
  }

  const getRoleFields = () => {
    switch (reportType) {
      case "morning":
        return [
          { key: "supervisor1", label: t("supervisor1") },
          { key: "supervisor2", label: t("supervisor2") },
          { key: "examiner1", label: t("examiner1") },
          { key: "examiner2", label: t("examiner2") },
        ]
      case "afternoon":
        return [
          { key: "supervisor1", label: t("supervisor1") },
          { key: "supervisor2", label: t("supervisor2") },
          { key: "examiner1", label: t("examiner1") },
          { key: "examiner2", label: t("examiner2") },
        ]
      case "joint":
        return [
          { key: "supervisor1", label: t("supervisor1") },
          { key: "supervisor2", label: t("supervisor2") },
          { key: "supervisor3", label: t("supervisor3") },
          { key: "examiner1", label: t("examiner1") },
          { key: "examiner2", label: t("examiner2") },
        ]
      default:
        return []
    }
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
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-lg md:text-xl font-bold text-balance">{t("formTitle")}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-12">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Student Information Card */}
            <Card className="glass shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">{t("studentInfo")}</CardTitle>
                <CardDescription>
                  {language === "id"
                    ? "Masukkan informasi mahasiswa yang akan dibuatkan laporan"
                    : "Enter student information for the report"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="studentName">{t("studentName")}</Label>
                  <Input
                    id="studentName"
                    placeholder={language === "id" ? "Masukkan nama mahasiswa" : "Enter student name"}
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="bg-background/50"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentId">{t("studentId")}</Label>
                  <Input
                    id="studentId"
                    placeholder={language === "id" ? "Masukkan NIM" : "Enter student ID"}
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="bg-background/50"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Report Type Selection Card */}
            <Card className="glass shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">{t("selectReportType")}</CardTitle>
                <CardDescription>
                  {language === "id"
                    ? "Pilih jenis laporan honorarium yang akan dibuat"
                    : "Select the type of honorarium report to generate"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="reportType">{t("reportType")}</Label>
                  <Select value={reportType} onValueChange={(value) => setReportType(value as ReportType)}>
                    <SelectTrigger id="reportType" className="bg-background/50">
                      <SelectValue placeholder={language === "id" ? "Pilih jenis laporan" : "Select report type"} />
                    </SelectTrigger>
                    <SelectContent className="glass">
                      <SelectItem value="morning">{t("morningClass")}</SelectItem>
                      <SelectItem value="afternoon">{t("afternoonClass")}</SelectItem>
                      <SelectItem value="joint">{t("jointSupervision")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Role Assignment Card - Only shown when report type is selected */}
            {reportType && (
              <Card className="glass shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">{t("roleAssignment")}</CardTitle>
                  <CardDescription>
                    {language === "id"
                      ? "Masukkan nama dosen untuk setiap peran"
                      : "Enter lecturer names for each role"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {getRoleFields().map((field) => (
                    <div key={field.key} className="space-y-2">
                      <Label htmlFor={field.key}>{field.label}</Label>
                      <Input
                        id={field.key}
                        placeholder={`${language === "id" ? "Masukkan nama" : "Enter name"} ${field.label}`}
                        value={roles[field.key] || ""}
                        onChange={(e) => handleRoleChange(field.key, e.target.value)}
                        className="bg-background/50"
                        required
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <Link href="/" className="hidden md:block">
                <Button type="button" variant="outline" className="w-full sm:w-auto glass bg-transparent">
                  {t("cancel")}
                </Button>
              </Link>
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto gap-2 shadow-lg hover:shadow-xl transition-all"
                disabled={!reportType}
              >
                <FileText className="w-5 h-5" />
                {t("generatePreview")}
              </Button>
            </div>
          </form>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav />
    </div>
  )
}
