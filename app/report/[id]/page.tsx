"use client"

import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { useTranslation } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Download, FileText } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { PDFPreview } from "@/components/pdf-preview"
import { generatePDF } from "@/lib/pdf-generator"

export default function ReportViewPage() {
  const params = useParams()
  const { language, reports, fees } = useStore()
  const t = useTranslation(language)
  const [report, setReport] = useState<any>(null)

  useEffect(() => {
    const foundReport = reports.find((r) => r.id === params.id)
    setReport(foundReport)
  }, [params.id, reports])

  const handleDownloadPDF = async () => {
    if (!report) return
    await generatePDF(report, fees, language, t)
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center">
        <Card className="glass p-8 text-center">
          <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg font-medium">{language === "id" ? "Laporan tidak ditemukan" : "Report not found"}</p>
          <Link href="/">
            <Button className="mt-4">{language === "id" ? "Kembali ke Beranda" : "Back to Home"}</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header with frosted glass effect */}
      <header className="sticky top-0 z-50 glass-strong">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-balance">{t("preview")}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleDownloadPDF} className="gap-2 rounded-xl">
              <Download className="w-4 h-4" />
              {t("downloadPdf")}
            </Button>
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          <PDFPreview report={report} fees={fees} language={language} t={t} />
        </div>
      </main>
    </div>
  )
}
