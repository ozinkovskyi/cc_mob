import { IUserState } from './IUser'
import { IProfileState } from './IProfile'
import { IPassState } from './IPass'
import { ISettingsState } from './ISettings'
import { ISearchState } from './ISearch'
import { IMessageState } from './IMessage'
import { IConversationState } from './IConveration'
import { IModalState } from './IModal'

export interface IGlobalState {
   user: IUserState
   profile: IProfileState
   conversation: IConversationState
   message: IMessageState
   search: ISearchState
   settings: ISettingsState
   password: IPassState
   modal: IModalState
}
