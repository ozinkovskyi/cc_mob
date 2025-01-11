import { SUBSCRIPTION_TYPES } from '../../../constants'

export type SubscriptionType =
   (typeof SUBSCRIPTION_TYPES)[keyof typeof SUBSCRIPTION_TYPES]

export interface ISubscriptionState {
   currentSubscription: string | null
   loading: boolean
   error: object | string | null
   callback?: () => void | null
   selectedSubscription: string | null
   currentTab: number
   selectedOptionType: SubscriptionType
}
