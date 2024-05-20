import React from 'react'
import Button from '../../components/common/Button'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { logoutUser, selectLoading } from '../../store/slices/userSlice'
import { SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import { SettingsContainer, SettingsText } from './styled'

const Settings = () => {
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const loading = useAppSelector(selectLoading)

   const handleLogout = async () => {
      try {
         await dispatch(logoutUser()).unwrap()
         navigation.navigate(SCREENS_NAME.HOME)
      } catch (e) {
         console.error(e)
      }
   }

   return (
      <SettingsContainer>
         <SettingsText>Settings</SettingsText>
         <Button onPress={handleLogout} title={'Log Out'} loading={loading} />
      </SettingsContainer>
   )
}

export default Settings
