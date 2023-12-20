import { IUser } from '../storeModels/IUser'

export interface AuthResponse {
   accessToken: string
   refreshToken: string
   user: IUser
}
