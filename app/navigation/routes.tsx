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
import Profile from '../screens/Profile/Profile'
import PrivacyAndSecurity from '../screens/PrivacyAndSecurity/PrivacyAndSecurity'
import Language from '../screens/Language/Language'
import ReportBug from '../screens/ReportBug/ReportBug'
import ProfileHeader from '../components/Header/ProfileHeader/ProfileHeader'
import ReportBugHeader from '../components/Header/ReportBugHeader/ReportBugHeader'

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
      name: SCREENS_NAME.PROFILE,
      component: Profile,
      options: {
         header: () => <ProfileHeader />,
         title: 'Profile',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerBackVisible: false,
      },
   },
   {
      name: SCREENS_NAME.PRIVACY_AND_SECURITY,
      component: PrivacyAndSecurity,
      options: {
         title: 'Privacy and Security',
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
      name: SCREENS_NAME.LANGUAGE,
      component: Language,
      options: {
         title: 'Language',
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
      name: SCREENS_NAME.REPORT_BUG,
      component: ReportBug,
      options: {
         header: () => <ReportBugHeader />,
         title: 'Report Bug',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerBackVisible: false,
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
