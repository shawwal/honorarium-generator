"use client"

import { useStore } from "@/lib/store"
import { useTranslation } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, FileText, Trash2 } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { id as idLocale, enUS } from "date-fns/locale"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { MobileNav } from "@/components/mobile-nav"

export default function DashboardPage() {
  const { language, reports, deleteReport } = useStore()
  const t = useTranslation(language)

  const getReportTypeName = (type: string) => {
    switch (type) {
      case "morning":
        return t("morningClass")
      case "afternoon":
        return t("afternoonClass")
      case "joint":
        return t("jointSupervision")
      default:
        return type
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return format(date, "dd MMM yyyy", {
      locale: language === "id" ? idLocale : enUS,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 pb-20 md:pb-0">
      {/* Header with frosted glass effect */}
      <header className="sticky top-0 z-40 glass-strong">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-lg md:text-xl font-bold text-balance">{t("dashboardTitle")}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-12">
        <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-balance">{t("dashboardTitle")}</h2>
            <p className="text-muted-foreground text-base md:text-lg text-pretty max-w-2xl mx-auto">
              {language === "id"
                ? "Sistem manajemen laporan honorarium untuk Fakultas Ekonomi dan Bisnis"
                : "Honorarium report management system for Economics and Business Faculty"}
            </p>
          </div>

          {/* Create New Report Button - Hidden on mobile (shown in bottom nav) */}
          <div className="hidden md:flex justify-center">
            <Link href="/create">
              <Button size="lg" className="gap-2 text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
                <Plus className="w-5 h-5" />
                {t("createNewReport")}
              </Button>
            </Link>
          </div>

          {/* Recent Reports Card */}
          <Card className="glass shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl">{t("recentReports")}</CardTitle>
              <CardDescription>
                {language === "id" ? "Daftar laporan yang telah dibuat" : "List of generated reports"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {reports.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <FileText className="w-16 h-16 mx-auto text-muted-foreground/50" />
                  <p className="text-lg font-medium text-muted-foreground">{t("noReports")}</p>
                  <p className="text-sm text-muted-foreground">{t("noReportsDesc")}</p>
                </div>
              ) : (
                <div className="rounded-lg border overflow-hidden">
                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="font-semibold">{t("studentName")}</TableHead>
                          <TableHead className="font-semibold">{t("studentId")}</TableHead>
                          <TableHead className="font-semibold">{t("reportType")}</TableHead>
                          <TableHead className="font-semibold">{t("dateCreated")}</TableHead>
                          <TableHead className="text-right font-semibold">{t("actions")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {reports.map((report) => (
                          <TableRow key={report.id} className="hover:bg-muted/30 transition-colors">
                            <TableCell className="font-medium">{report.studentName}</TableCell>
                            <TableCell className="text-muted-foreground">{report.studentId}</TableCell>
                            <TableCell>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                {getReportTypeName(report.reportType)}
                              </span>
                            </TableCell>
                            <TableCell className="text-muted-foreground">{formatDate(report.createdAt)}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Link href={`/report/${report.id}`}>
                                  <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                                    <FileText className="w-4 h-4" />
                                    {t("view")}
                                  </Button>
                                </Link>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteReport(report.id)}
                                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-3 p-3">
                    {reports.map((report) => (
                      <Card key={report.id} className="glass">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 flex-1">
                              <p className="font-semibold text-base">{report.studentName}</p>
                              <p className="text-sm text-muted-foreground">{report.studentId}</p>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                {getReportTypeName(report.reportType)}
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteReport(report.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10 -mt-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t">
                            <p className="text-xs text-muted-foreground">{formatDate(report.createdAt)}</p>
                            <Link href={`/report/${report.id}`}>
                              <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                                <FileText className="w-4 h-4" />
                                {t("view")}
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav />
    </div>
  )
}
