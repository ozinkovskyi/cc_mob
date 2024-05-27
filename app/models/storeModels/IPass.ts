export interface IPassState {
   isMatched: boolean
   loading: boolean
   error: object | null
   isDisabled: boolean
   callback?: () => void | null
   newPassword: string | null
   confirmNewPassword: string | null
}
