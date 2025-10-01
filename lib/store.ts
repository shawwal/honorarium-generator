import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Language = "id" | "en"

export type ReportType = "morning" | "afternoon" | "joint"

export interface HonorariumFees {
  morning: {
    seminar: number
    supervisor1: number
    supervisor2: number
    examiner1: number
    examiner2: number
  }
  afternoon: {
    seminar: number
    supervisor1: number
    supervisor2: number
    examiner1: number
    examiner2: number
  }
  joint: {
    seminar: number
    supervisor1: number
    supervisor2: number
    supervisor3: number
    examiner1: number
    examiner2: number
  }
}

export interface Report {
  id: string
  studentName: string
  studentId: string
  reportType: ReportType
  roles: Record<string, string>
  createdAt: string
}

interface AppState {
  language: Language
  setLanguage: (language: Language) => void

  fees: HonorariumFees
  updateFees: (fees: Partial<HonorariumFees>) => void

  reports: Report[]
  addReport: (report: Omit<Report, "id" | "createdAt">) => void
  deleteReport: (id: string) => void
}

const defaultFees: HonorariumFees = {
  morning: {
    seminar: 150000,
    supervisor1: 300000,
    supervisor2: 200000,
    examiner1: 250000,
    examiner2: 250000,
  },
  afternoon: {
    seminar: 100000,
    supervisor1: 200000,
    supervisor2: 150000,
    examiner1: 200000,
    examiner2: 200000,
  },
  joint: {
    seminar: 150000,
    supervisor1: 200000,
    supervisor2: 200000,
    supervisor3: 200000,
    examiner1: 250000,
    examiner2: 250000,
  },
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      language: "id",
      setLanguage: (language) => set({ language }),

      fees: defaultFees,
      updateFees: (newFees) =>
        set((state) => ({
          fees: {
            ...state.fees,
            ...newFees,
          },
        })),

      reports: [],
      addReport: (report) =>
        set((state) => ({
          reports: [
            {
              ...report,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
            ...state.reports,
          ],
        })),
      deleteReport: (id) =>
        set((state) => ({
          reports: state.reports.filter((r) => r.id !== id),
        })),
    }),
    {
      name: "honorarium-storage",
    },
  ),
)
