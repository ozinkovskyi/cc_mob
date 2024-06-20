export interface ProfileData {
   username?: string
   avatar?: string
   bio?: string
   preference?: string[]
}

export interface IProfileState {
   username: string | null
   avatar: string | null
   bio: string | null
   loading: boolean
   error: string | null
   isDisabled: boolean
   callback?: () => void | null
}
