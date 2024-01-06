import { IRoute } from '../models/navigation'
import Home from '../screens/Home/Home'
import Main from '../screens/Main/Main'
import Login from '../screens/Login/Login'
import Signup from '../screens/Signup/Signup'
import theme from '../../theme'
import { SCREENS_NAME } from '../../constants'
import Conversation from '../screens/Conversation/Conversation'
import CreateConversation from '../screens/CreateConversation/CreateConversation'
import NameSearch from '../screens/NameSearch/NameSearch'
import BackButton from '../components/Header/BackButton/BackButton'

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
      options: { headerShown: false },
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
         title: 'Conversation',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION,
      component: CreateConversation,
      options: {
         presentation: 'modal',
         title: 'New Chat',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
         headerLeft: () => <BackButton label={'Cancel'} />,
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION_BY_NAME_SEARCH,
      component: NameSearch,
      options: {
         presentation: 'modal',

         title: 'Name Search',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
         headerLeft: () => <BackButton label={'Back'} />,
      },
   },
]

