import { IRoute } from '../models/navigation'
import Home from '../screens/Home/Home'
import Main from '../screens/Main/Main'
import Login from '../screens/Login/Login'
import Signup from '../screens/Signup/Signup'
import theme from '../../theme'
import { SCREENS_NAME } from '../../constants'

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
            padding: 20,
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
      options: {
         title: 'Main',
         headerStyle: {
            backgroundColor: theme.colors.backdrop,
         },
         headerTintColor: '#fff',
         headerTitleStyle: {
            fontWeight: 'bold',
         },
      },
   },
]
