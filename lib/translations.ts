export type Language = "id" | "en"

export const translations = {
  id: {
    // Navigation
    home: "Beranda",
    createNew: "Buat Baru",
    settings: "Pengaturan",

    // Dashboard
    dashboardTitle: "Generator Laporan Honorarium",
    createNewReport: "+ Buat Laporan Baru",
    recentReports: "Laporan Terbaru",
    noReports: "Belum ada laporan",
    noReportsDesc: "Mulai dengan membuat laporan baru",

    // Table Headers
    studentName: "Nama Mahasiswa",
    studentId: "NIM",
    reportType: "Jenis Laporan",
    dateCreated: "Tanggal Dibuat",
    actions: "Aksi",

    // Report Types
    morningClass: "Honor Skripsi Kelas Pagi",
    afternoonClass: "Honor Skripsi Kelas Sore",
    jointSupervision: "Honor Skripsi Bimbingan Bersama",

    // Form
    formTitle: "Buat Laporan Honorarium",
    studentInfo: "Informasi Mahasiswa",
    selectReportType: "Pilih Jenis Laporan",
    roleAssignment: "Penugasan Peran",
    supervisor1: "Pembimbing 1",
    supervisor2: "Pembimbing 2",
    supervisor3: "Pembimbing 3",
    examiner1: "Penguji 1",
    examiner2: "Penguji 2",
    generatePreview: "Generate & Preview PDF",
    cancel: "Batal",

    // PDF
    downloadPdf: "Unduh PDF",
    preview: "Preview",

    // Settings
    settingsTitle: "Pengaturan",
    languageSettings: "Pengaturan Bahasa",
    selectLanguage: "Pilih Bahasa",
    indonesian: "Bahasa Indonesia",
    english: "English",
    feeSettings: "Pengaturan Honorarium",
    morningClassFees: "Honorarium Kelas Pagi",
    afternoonClassFees: "Honorarium Kelas Sore",
    jointSupervisionFees: "Honorarium Bimbingan Bersama",
    seminarFee: "Biaya Seminar",
    supervisor1Fee: "Biaya Pembimbing 1",
    supervisor2Fee: "Biaya Pembimbing 2",
    supervisor3Fee: "Biaya Pembimbing 3",
    examiner1Fee: "Biaya Penguji 1",
    examiner2Fee: "Biaya Penguji 2",
    saveSettings: "Simpan Pengaturan",
    settingsSaved: "Pengaturan berhasil disimpan",

    // PDF Table Headers
    no: "NO",
    name: "NAMA",
    description: "KETERANGAN",
    seminar: "SEMINAR",
    supervisor: "PEMBIMBING",
    exam: "UJIAN",
    total: "JUMLAH",
    signature: "TANDA TANGAN",

    // Common
    view: "Lihat",
    download: "Unduh",
    delete: "Hapus",
    close: "Tutup",
    save: "Simpan",
    theme: "Tema",
    lightMode: "Mode Terang",
    darkMode: "Mode Gelap",
  },
  en: {
    // Navigation
    home: "Home",
    createNew: "Create New",
    settings: "Settings",

    // Dashboard
    dashboardTitle: "Honorarium Report Generator",
    createNewReport: "+ Create New Report",
    recentReports: "Recent Reports",
    noReports: "No reports yet",
    noReportsDesc: "Start by creating a new report",

    // Table Headers
    studentName: "Student Name",
    studentId: "Student ID",
    reportType: "Report Type",
    dateCreated: "Date Created",
    actions: "Actions",

    // Report Types
    morningClass: "Morning Class Thesis Honorarium",
    afternoonClass: "Afternoon Class Thesis Honorarium",
    jointSupervision: "Joint Supervision Thesis Honorarium",

    // Form
    formTitle: "Create Honorarium Report",
    studentInfo: "Student Information",
    selectReportType: "Select Report Type",
    roleAssignment: "Role Assignment",
    supervisor1: "Supervisor 1",
    supervisor2: "Supervisor 2",
    supervisor3: "Supervisor 3",
    examiner1: "Examiner 1",
    examiner2: "Examiner 2",
    generatePreview: "Generate & Preview PDF",
    cancel: "Cancel",

    // PDF
    downloadPdf: "Download PDF",
    preview: "Preview",

    // Settings
    settingsTitle: "Settings",
    languageSettings: "Language Settings",
    selectLanguage: "Select Language",
    indonesian: "Bahasa Indonesia",
    english: "English",
    feeSettings: "Honorarium Fee Settings",
    morningClassFees: "Morning Class Fees",
    afternoonClassFees: "Afternoon Class Fees",
    jointSupervisionFees: "Joint Supervision Fees",
    seminarFee: "Seminar Fee",
    supervisor1Fee: "Supervisor 1 Fee",
    supervisor2Fee: "Supervisor 2 Fee",
    supervisor3Fee: "Supervisor 3 Fee",
    examiner1Fee: "Examiner 1 Fee",
    examiner2Fee: "Examiner 2 Fee",
    saveSettings: "Save Settings",
    settingsSaved: "Settings saved successfully",

    // PDF Table Headers
    no: "NO",
    name: "NAME",
    description: "DESCRIPTION",
    seminar: "SEMINAR",
    supervisor: "SUPERVISOR",
    exam: "EXAM",
    total: "TOTAL",
    signature: "SIGNATURE",

    // Common
    view: "View",
    download: "Download",
    delete: "Delete",
    close: "Close",
    save: "Save",
    theme: "Theme",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
  },
}

export type TranslationKey = keyof typeof translations.id

export function useTranslation(language: Language) {
  return (key: TranslationKey): string => {
    return translations[language][key] || key
  }
}
