import type { Report, HonorariumFees, Language } from "./store"
import type { TranslationKey } from "./translations"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import { format } from "date-fns"
import { id as idLocale, enUS } from "date-fns/locale"

export async function generatePDF(
  report: Report,
  fees: HonorariumFees,
  language: Language,
  t: (key: TranslationKey) => string,
) {
  const doc = new jsPDF()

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

  // Header
  doc.setFontSize(16)
  doc.setFont("helvetica", "bold")
  doc.text(getReportTitle(), doc.internal.pageSize.getWidth() / 2, 20, { align: "center" })

  doc.setFontSize(12)
  doc.text(
    language === "id" ? "FAKULTAS EKONOMI DAN BISNIS" : "FACULTY OF ECONOMICS AND BUSINESS",
    doc.internal.pageSize.getWidth() / 2,
    30,
    { align: "center" },
  )

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text(
    language === "id" ? "TAHUN AKADEMIK 2024/2025" : "ACADEMIC YEAR 2024/2025",
    doc.internal.pageSize.getWidth() / 2,
    37,
    { align: "center" },
  )

  // Student Info
  doc.setFontSize(11)
  doc.text(`${t("studentName")}: ${report.studentName}`, 14, 50)
  doc.text(`${t("studentId")}: ${report.studentId}`, 14, 57)

  // Table Data
  const feeData = fees[report.reportType]
  const tableData: any[] = []

  if (report.reportType === "joint") {
    tableData.push([
      "1",
      report.roles.supervisor1 || "",
      t("supervisor1"),
      formatCurrency(feeData.seminar),
      formatCurrency(feeData.supervisor1),
      "-",
      formatCurrency(feeData.seminar + feeData.supervisor1),
      "",
    ])
    tableData.push([
      "2",
      report.roles.supervisor2 || "",
      t("supervisor2"),
      "-",
      formatCurrency(feeData.supervisor2),
      "-",
      formatCurrency(feeData.supervisor2),
      "",
    ])
    tableData.push([
      "3",
      report.roles.supervisor3 || "",
      t("supervisor3"),
      "-",
      formatCurrency(feeData.supervisor3),
      "-",
      formatCurrency(feeData.supervisor3),
      "",
    ])
    tableData.push([
      "4",
      report.roles.examiner1 || "",
      t("examiner1"),
      "-",
      "-",
      formatCurrency(feeData.examiner1),
      formatCurrency(feeData.examiner1),
      "",
    ])
    tableData.push([
      "5",
      report.roles.examiner2 || "",
      t("examiner2"),
      "-",
      "-",
      formatCurrency(feeData.examiner2),
      formatCurrency(feeData.examiner2),
      "",
    ])
  } else {
    tableData.push([
      "1",
      report.roles.supervisor1 || "",
      t("supervisor1"),
      formatCurrency(feeData.seminar),
      formatCurrency(feeData.supervisor1),
      "-",
      formatCurrency(feeData.seminar + feeData.supervisor1),
      "",
    ])
    tableData.push([
      "2",
      report.roles.supervisor2 || "",
      t("supervisor2"),
      "-",
      formatCurrency(feeData.supervisor2),
      "-",
      formatCurrency(feeData.supervisor2),
      "",
    ])
    tableData.push([
      "3",
      report.roles.examiner1 || "",
      t("examiner1"),
      "-",
      "-",
      formatCurrency(feeData.examiner1),
      formatCurrency(feeData.examiner1),
      "",
    ])
    tableData.push([
      "4",
      report.roles.examiner2 || "",
      t("examiner2"),
      "-",
      "-",
      formatCurrency(feeData.examiner2),
      formatCurrency(feeData.examiner2),
      "",
    ])
  }

  // Generate Table
  autoTable(doc, {
    startY: 65,
    head: [
      [t("no"), t("name"), t("description"), t("seminar"), t("supervisor"), t("exam"), t("total"), t("signature")],
    ],
    body: tableData,
    theme: "grid",
    headStyles: {
      fillColor: [22, 78, 99],
      textColor: 255,
      fontStyle: "bold",
      halign: "center",
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    columnStyles: {
      0: { halign: "center", cellWidth: 10 },
      1: { cellWidth: 40 },
      2: { cellWidth: 30 },
      3: { halign: "right", cellWidth: 25 },
      4: { halign: "right", cellWidth: 25 },
      5: { halign: "right", cellWidth: 25 },
      6: { halign: "right", cellWidth: 25 },
      7: { halign: "center", cellWidth: 20 },
    },
  })

  // Footer
  const finalY = (doc as any).lastAutoTable.finalY + 20
  const currentDate = format(new Date(), "dd MMMM yyyy", {
    locale: language === "id" ? idLocale : enUS,
  })

  doc.text(`Pontianak, ${currentDate}`, doc.internal.pageSize.getWidth() - 14, finalY, { align: "right" })
  doc.text(
    language === "id" ? "Wakil Dekan Bidang Akademik" : "Vice Dean for Academic Affairs",
    doc.internal.pageSize.getWidth() - 14,
    finalY + 7,
    { align: "right" },
  )

  doc.text(
    language === "id" ? "Nama Wakil Dekan" : "Vice Dean Name",
    doc.internal.pageSize.getWidth() - 14,
    finalY + 35,
    { align: "right" },
  )
  doc.setFontSize(9)
  doc.text(
    language === "id" ? "NIP. 123456789" : "Employee ID: 123456789",
    doc.internal.pageSize.getWidth() - 14,
    finalY + 41,
    { align: "right" },
  )

  // Save PDF
  doc.save(`Honorarium_${report.studentName}_${report.studentId}.pdf`)
}
