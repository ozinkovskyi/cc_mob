import { IRoute } from '../models/navigation'
import Home from '../screens/Home/Home'
import Main from '../screens/Main/Main'
import Login from '../screens/Login/Login'
import Signup from '../screens/Signup/Signup'
import theme from '../../theme'
import { SCREENS_NAME } from '../../constants'
import Conversation from '../screens/Conversation/Conversation'
import CreateConversationNavigator from './CreateConversationNavigator/CreateConversationNavigator'
import ConversationHeader from '../components/Header/ConversationHeader/ConversationHeader'
import RecoveryPassword from '../screens/RecoveryPassword/RecoveryPassword'

export const routes: IRoute[] = [
   {
      name: SCREENS_NAME.LOGIN,
      component: Login,
      options: {
         title: 'Log in',
         headerStyle: {
            backgroundColor: theme.colors.background,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
      },
   },
   {
      name: SCREENS_NAME.RECOVERY_PASSWORD,
      component: RecoveryPassword,
      options: {
         title: 'Password recovery',
         headerStyle: {
            backgroundColor: theme.colors.background,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
         headerBackTitle: 'Back',
      },
   },
   {
      name: SCREENS_NAME.SIGNUP,
      component: Signup,
      options: {
         title: 'Sign up',
         headerStyle: {
            backgroundColor: theme.colors.background,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
      },
   },
   {
      name: SCREENS_NAME.HOME,
      component: Home,
      options: {
         title: '',
         headerShown: false,
      },
   },
   {
      name: SCREENS_NAME.MAIN,
      component: Main,
      options: { headerShown: false },
   },
   {
      name: SCREENS_NAME.CONVERSATION,
      component: Conversation,
      options: {
         header: () => <ConversationHeader />,
         title: 'Conversation',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerBackVisible: false,
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION,
      component: CreateConversationNavigator,
      options: { headerShown: false, presentation: 'modal' },
   },
]
