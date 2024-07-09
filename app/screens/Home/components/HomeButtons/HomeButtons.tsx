import React, { useState } from 'react'
import Button from '../../../../components/common/Button'
import { SCREENS_NAME } from '../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import { appleIco, emailIco } from '../../../../components/Svg/SvgIcons'
import { SvgXml } from 'react-native-svg'
import { AppleButton, AppleButtonText } from './styled'
import * as AppleAuthentication from 'expo-apple-authentication'
import {
   loginAppleUser,
   selectLoading,
} from '../../../../store/slices/userSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useTranslation } from 'react-i18next'
import Analytics from '../../../../utils/analitycs/AnalyticsService'
import { UserEvents } from '../../../../utils/analitycs/constants'

const HomeButtons = () => {
   const [isOpen, setIsOpen] = useState(false)
   const loading = useAppSelector(selectLoading)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const handleAppleSignIn = async () => {
      try {
         const { identityToken, fullName } =
            await AppleAuthentication.signInAsync({
               requestedScopes: [
                  AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                  AppleAuthentication.AppleAuthenticationScope.EMAIL,
               ],
            })

         const { user } = await dispatch(
            loginAppleUser({ identityToken, fullName })
         ).unwrap()

         const firstLoggedIn = await AsyncStorage.getItem('firstLoggedIn')

         Analytics.track(
            firstLoggedIn ? UserEvents.LOGIN : UserEvents.SIGN_UP,
            {
               user_id: user?.id,
               user_email: user?.email,
               user_is_activated: user?.isActivated,
            }
         )
         Analytics.identify(user?.id)

         navigation.reset({
            index: 0,
            routes: [
               {
                  name: firstLoggedIn
                     ? SCREENS_NAME.MAIN
                     : SCREENS_NAME.PREFERENCE_STEP_1,
               },
            ],
         })
         await AsyncStorage.setItem('firstLoggedIn', 'true')
      } catch (e) {
         console.error(e)
      }
   }

   const btnData = [
      //TODO:: implement google auth
      // { title: 'Other options', icon: '', onPress: () => setIsOpen(true) },
      {
         title: t('home.emailBtn'),
         icon: emailIco,
         onPress: () => navigation.navigate(SCREENS_NAME.SIGNUP),
      },
      {
         title: t('home.appleBtn'),
         icon: appleIco,
         onPress: handleAppleSignIn,
      },
      // {
      //    title: 'Continue with Google',
      //    icon: googleIco,
      //    onPress: () => {},
      // },
   ]

   return (
      <>
         {isOpen ? (
            <>
               {btnData.map(
                  (item, i) =>
                     i > 0 && (
                        <React.Fragment key={i}>
                           <Button
                              title={item.title}
                              icon={item.icon}
                              onPress={item.onPress}
                              loading={loading}
                           />
                        </React.Fragment>
                     )
               )}
            </>
         ) : (
            <>
               <AppleButton onPress={btnData[1].onPress}>
                  <SvgXml xml={btnData[1].icon} />
                  <AppleButtonText>{btnData[1].title}</AppleButtonText>
               </AppleButton>
               <Button
                  title={btnData[0].title}
                  icon={btnData[0].icon}
                  onPress={btnData[0].onPress}
               />
            </>
         )}
      </>
   )
}

export default HomeButtons
