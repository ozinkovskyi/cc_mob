import React, { useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { logoutUser, selectLoading } from '../../store/slices/userSlice'
import { SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import { Row, SettingsContainer, SettingsTitle } from './styled'
import SettingsLinks from '../../components/Settings/SettingsLinks/SettingsLinks'
import SettingsList from '../../components/Settings/SettingsList/SettingsList'
import { isAuthenticated } from '../../services/authService'
import { useTranslation } from 'react-i18next'

const Settings = () => {
   const [isAuth, setIsAuth] = useState<boolean>(false)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const loading = useAppSelector(selectLoading)
   const { t } = useTranslation()

   const handleLogout = async () => {
      try {
         if (isAuth) {
            await dispatch(logoutUser())
            navigation.navigate(SCREENS_NAME.HOME)
         }
      } catch (e) {
         console.error(e)
      }
   }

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
            onPress={handleLogout}
            title={t('screens.settings.logoutBtn')}
            loading={loading}
            borderRadius={'14'}
         />
      </SettingsContainer>
   )
}

export default Settings
