"use client"

import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Report, HonorariumFees, Language } from "@/lib/store"
import type { TranslationKey } from "@/lib/translations"
import { format } from "date-fns"
import { id as idLocale, enUS } from "date-fns/locale"

interface PDFPreviewProps {
  report: Report
  fees: HonorariumFees
  language: Language
  t: (key: TranslationKey) => string
}

export function PDFPreview({ report, fees, language, t }: PDFPreviewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getReportTitle = () => {
    switch (report.reportType) {
      case "morning":
        return language === "id" ? "HONOR SKRIPSI KELAS PAGI" : "MORNING CLASS THESIS HONORARIUM"
      case "afternoon":
        return language === "id" ? "HONOR SKRIPSI KELAS SORE" : "AFTERNOON CLASS THESIS HONORARIUM"
      case "joint":
        return language === "id" ? "HONOR SKRIPSI BIMBINGAN BERSAMA" : "JOINT SUPERVISION THESIS HONORARIUM"
      default:
        return ""
    }
  }

  const getTableData = () => {
    const feeData = fees[report.reportType]
    const data: any[] = []

    if (report.reportType === "joint") {
      // Joint supervision has 3 supervisors
      data.push({
        no: 1,
        name: report.roles.supervisor1 || "",
        description: t("supervisor1"),
        seminar: feeData.seminar,
        supervisor: feeData.supervisor1,
        exam: 0,
        total: feeData.seminar + feeData.supervisor1,
      })
      data.push({
        no: 2,
        name: report.roles.supervisor2 || "",
        description: t("supervisor2"),
        seminar: 0,
        supervisor: feeData.supervisor2,
        exam: 0,
        total: feeData.supervisor2,
      })
      data.push({
        no: 3,
        name: report.roles.supervisor3 || "",
        description: t("supervisor3"),
        seminar: 0,
        supervisor: feeData.supervisor3,
        exam: 0,
        total: feeData.supervisor3,
      })
      data.push({
        no: 4,
        name: report.roles.examiner1 || "",
        description: t("examiner1"),
        seminar: 0,
        supervisor: 0,
        exam: feeData.examiner1,
        total: feeData.examiner1,
      })
      data.push({
        no: 5,
        name: report.roles.examiner2 || "",
        description: t("examiner2"),
        seminar: 0,
        supervisor: 0,
        exam: feeData.examiner2,
        total: feeData.examiner2,
      })
    } else {
      // Morning and afternoon classes have 2 supervisors
      data.push({
        no: 1,
        name: report.roles.supervisor1 || "",
        description: t("supervisor1"),
        seminar: feeData.seminar,
        supervisor: feeData.supervisor1,
        exam: 0,
        total: feeData.seminar + feeData.supervisor1,
      })
      data.push({
        no: 2,
        name: report.roles.supervisor2 || "",
        description: t("supervisor2"),
        seminar: 0,
        supervisor: feeData.supervisor2,
        exam: 0,
        total: feeData.supervisor2,
      })
      data.push({
        no: 3,
        name: report.roles.examiner1 || "",
        description: t("examiner1"),
        seminar: 0,
        supervisor: 0,
        exam: feeData.examiner1,
        total: feeData.examiner1,
      })
      data.push({
        no: 4,
        name: report.roles.examiner2 || "",
        description: t("examiner2"),
        seminar: 0,
        supervisor: 0,
        exam: feeData.examiner2,
        total: feeData.examiner2,
      })
    }

    return data
  }

  const tableData = getTableData()
  const currentDate = format(new Date(), "dd MMMM yyyy", {
    locale: language === "id" ? idLocale : enUS,
  })

  return (
    <Card className="glass shadow-2xl p-8 md:p-12 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2 border-b pb-6">
        <h1 className="text-2xl md:text-3xl font-bold">{getReportTitle()}</h1>
        <p className="text-lg font-medium">
          {language === "id" ? "FAKULTAS EKONOMI DAN BISNIS" : "FACULTY OF ECONOMICS AND BUSINESS"}
        </p>
        <p className="text-muted-foreground">
          {language === "id" ? "TAHUN AKADEMIK 2024/2025" : "ACADEMIC YEAR 2024/2025"}
        </p>
      </div>

      {/* Student Info */}
      <div className="space-y-2 border-b pb-6">
        <div className="flex gap-4">
          <span className="font-medium min-w-32">{t("studentName")}</span>
          <span>: {report.studentName}</span>
        </div>
        <div className="flex gap-4">
          <span className="font-medium min-w-32">{t("studentId")}</span>
          <span>: {report.studentId}</span>
        </div>
      </div>

      {/* Honorarium Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="text-center font-bold border">{t("no")}</TableHead>
              <TableHead className="font-bold border">{t("name")}</TableHead>
              <TableHead className="font-bold border">{t("description")}</TableHead>
              <TableHead className="text-right font-bold border">{t("seminar")}</TableHead>
              <TableHead className="text-right font-bold border">{t("supervisor")}</TableHead>
              <TableHead className="text-right font-bold border">{t("exam")}</TableHead>
              <TableHead className="text-right font-bold border">{t("total")}</TableHead>
              <TableHead className="text-center font-bold border">{t("signature")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((row) => (
              <TableRow key={row.no}>
                <TableCell className="text-center border">{row.no}</TableCell>
                <TableCell className="border">{row.name}</TableCell>
                <TableCell className="border">{row.description}</TableCell>
                <TableCell className="text-right border">
                  {row.seminar > 0 ? formatCurrency(row.seminar) : "-"}
                </TableCell>
                <TableCell className="text-right border">
                  {row.supervisor > 0 ? formatCurrency(row.supervisor) : "-"}
                </TableCell>
                <TableCell className="text-right border">{row.exam > 0 ? formatCurrency(row.exam) : "-"}</TableCell>
                <TableCell className="text-right font-medium border">{formatCurrency(row.total)}</TableCell>
                <TableCell className="border h-16"></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Footer */}
      <div className="flex justify-end pt-6">
        <div className="text-center space-y-16 min-w-64">
          <p>
            Pontianak, {currentDate}
            <br />
            {language === "id" ? "Wakil Dekan Bidang Akademik" : "Vice Dean for Academic Affairs"}
          </p>
          <div className="border-t pt-2">
            <p className="font-medium">
              {language === "id" ? "Nama Wakil Dekan" : "Vice Dean Name"}
              <br />
              <span className="text-sm text-muted-foreground">
                {language === "id" ? "NIP. 123456789" : "Employee ID: 123456789"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
