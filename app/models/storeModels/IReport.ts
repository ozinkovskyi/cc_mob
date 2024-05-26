export interface IReportState {
   error: string | null
   isDisabled: boolean
   callback?: () => void | null
}
