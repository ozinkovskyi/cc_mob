import React, { useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import { useAppDispatch, useAppSelector } from '../../hooks'
import {
   logoutUser,
   selectLoading,
   selectUser,
} from '../../store/slices/userSlice'
import { SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import { Row, SettingsContainer, SettingsTitle } from './styled'
import SettingsLinks from '../../components/Settings/SettingsLinks/SettingsLinks'
import SettingsList from '../../components/Settings/SettingsList/SettingsList'
import { isAuthenticated } from '../../services/authService'
import { useTranslation } from 'react-i18next'
import Analytics from '../../utils/analitycs/AnalyticsService'
import { UserEvents } from '../../utils/analitycs/constants'
import { throttle } from 'lodash'

const Settings = () => {
   const [isAuth, setIsAuth] = useState<boolean>(false)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const loading = useAppSelector(selectLoading)
   const { t } = useTranslation()
   const user = useAppSelector(selectUser)

   const handleLogout = async () => {
      try {
         if (isAuth) {
            Analytics.identify(user?.id)
            Analytics.track(UserEvents.LOGOUT, {
               user_id: user?.id,
            })
            Analytics.reset()
            await dispatch(logoutUser())
            navigation.navigate(SCREENS_NAME.HOME)
         }
      } catch (e) {
         console.error(e)
      }
   }

   const throttledLogout = throttle(handleLogout, 5000)

   useEffect(() => {
      const checkAuth = async () => {
         const authStatus = await isAuthenticated()
         setIsAuth(authStatus)
         if (!authStatus) {
            navigation.navigate(SCREENS_NAME.HOME)
         }
      }
      checkAuth()
   }, [navigation])

   return (
      <SettingsContainer>
         <Row>
            <SettingsTitle>{t('screens.settings.title')}</SettingsTitle>
            <SettingsList />
            <SettingsLinks />
         </Row>

         <Button
            onPress={throttledLogout}
            title={t('screens.settings.logoutBtn')}
            loading={loading}
            borderRadius={'14'}
         />
      </SettingsContainer>
   )
}

export default Settings
