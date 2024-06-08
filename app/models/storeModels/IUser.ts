export interface IUser {
   email: string
   isActivated: boolean
   id: string
}

export interface IUserState {
   user: IUser | null
   loading: boolean
   error: any | null
}
