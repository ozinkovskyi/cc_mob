import { IUserState } from './IUser'
import { IProfileState } from './IProfile'
import { IPassState } from './IPass'
import { ISettingsState } from './ISettings'
import { ISearchState } from './ISearch'
import { IMessageState } from './IMessage'

export interface IGlobalState {
   user: IUserState
   profile: IProfileState
   message: IMessageState
   search: ISearchState
   settings: ISettingsState
   password: IPassState
}
