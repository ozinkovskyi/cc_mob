import { ComponentType } from 'react'
import { NativeStackNavigationOptions } from '@react-navigation/native-stack'

export interface IRoute {
   name: string
   component: ComponentType<any>
   options?: NativeStackNavigationOptions
}

export interface ITab {
   name: string
   component: ComponentType<any>
   options?: any
}

export type RootStackParamList = {
   PREFERENCE_STEP_1: undefined
   PREFERENCE_STEP_2: undefined
   PREFERENCE_STEP_3: undefined
   CHANGE_PASSWORD_STEP_1: undefined
   CHANGE_PASSWORD_STEP_2: undefined
   CHANGE_PASSWORD_STEP_3: undefined
   CHANGE_PASSWORD_STEP_4: undefined
   REPORT_BUG: undefined
   LANGUAGE: undefined
   PRIVACY_AND_SECURITY: undefined
   PROFILE: undefined
   RECOVERY_PASSWORD: undefined
   HOME: undefined
   MAIN: undefined
   LOGIN: undefined
   SIGNUP: undefined
   GUIDED_TOUR: undefined
   CHATS: undefined
   SETTINGS: undefined
   LIKED: undefined
   CONVERSATION: { conversationId: string }
   CREATE_CONVERSATION: undefined
   CREATE_CONVERSATION_STEP_1: undefined
   CREATE_CONVERSATION_STEP_2_BY_NAME: undefined
   CREATE_CONVERSATION_STEP_2_BY_DESCRIPTION: undefined
   CREATE_CONVERSATION_STEP_3: undefined
   CONNECT: undefined
   SUBSCRIPTION: undefined
}
