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
import PrivacyAndSecurityHeader from '../components/Header/PrivacyAndSecurityHeader/PrivacyAndSecurityHeader'
import Step1 from '../screens/ChangePassword/Step1/Step1'
import Step2 from '../screens/ChangePassword/Step2/Step2'
import Step3 from '../screens/ChangePassword/Step3/Step3'
import Step4 from '../screens/ChangePassword/Step4/Step4'
import ChangePasswordHeader from '../components/Header/ChangePasswordHeader/ChangePasswordHeader'
import LanguageHeader from '../components/Header/LanguageHeader/LanguageHeader'
import SignUpHeader from '../components/Header/SignUpHeader/SignUpHeader'
import LoginHeader from '../components/Header/LoginHeader/LoginHeader'
import GuidedTour from '../screens/GuidedTour/GuidedTour'
import PreferenceStep1 from '../screens/Preference/PreferenceStep1/PreferenceStep1'
import PreferenceStep2 from '../screens/Preference/PreferenceStep2/PreferenceStep2'
import PreferenceStep3 from '../screens/Preference/PreferenceStep3/PreferenceStep3'

export const routes: IRoute[] = [
   {
      name: SCREENS_NAME.LOGIN,
      component: Login,
      options: {
         header: () => <LoginHeader />,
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
         header: () => <SignUpHeader />,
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
         header: () => <PrivacyAndSecurityHeader />,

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
      name: SCREENS_NAME.CHANGE_PASSWORD_STEP_1,
      component: Step1,
      options: {
         header: () => <ChangePasswordHeader />,

         title: 'Change Password',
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
      component: Step2,
      name: SCREENS_NAME.CHANGE_PASSWORD_STEP_2,
      options: {
         header: () => <ChangePasswordHeader />,

         title: 'Change Password',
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
      name: SCREENS_NAME.CHANGE_PASSWORD_STEP_3,
      component: Step3,
      options: {
         header: () => <ChangePasswordHeader />,

         title: 'Change Password',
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
      name: SCREENS_NAME.CHANGE_PASSWORD_STEP_4,
      component: Step4,
      options: {
         header: () => <ChangePasswordHeader />,

         title: 'Change Password',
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
         header: () => <LanguageHeader />,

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
      name: SCREENS_NAME.GUIDED_TOUR,
      component: GuidedTour,
      options: {
         title: '',
         headerShown: false,
      },
   },
   {
      name: SCREENS_NAME.PREFERENCE_STEP_1,
      component: PreferenceStep1,
      options: {
         title: '',
         headerShown: false,
      },
   },
   {
      name: SCREENS_NAME.PREFERENCE_STEP_2,
      component: PreferenceStep2,
      options: {
         title: '',
         headerShown: false,
      },
   },
   {
      name: SCREENS_NAME.PREFERENCE_STEP_3,
      component: PreferenceStep3,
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
