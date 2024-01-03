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
   Home: undefined;
   Main: undefined;
   Login: undefined;
   Signup: undefined;
   Conversation: { conversationId: string };
};
