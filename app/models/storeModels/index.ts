import { IUserState } from './IUser'
import { IProfileState } from './IProfile'
import { IPassState } from './IPass'
import { ISettingsState } from './ISettings'
import { ISearchState } from './ISearch'
import { IMessageState } from './IMessage'
import { IConversationState } from './IConveration'
import { IModalState } from './IModal'
import { ILikedState } from './ILiked'
import { IReportState } from './IReport'
import { ISubscriptionState } from './ISubscriptionState'
import { IPointsState } from './IPointsState'

export interface IGlobalState {
   user: IUserState
   profile: IProfileState
   conversation: IConversationState
   message: IMessageState
   search: ISearchState
   settings: ISettingsState
   password: IPassState
   modal: IModalState
   liked: ILikedState
   report: IReportState
   subscription: ISubscriptionState
   points: IPointsState
}
