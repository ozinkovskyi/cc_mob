import React from 'react'
import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import Button from '../../components/common/Button'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { logoutUser, selectLoading } from '../../store/slices/userSlice'
import { SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'

const SettingsContainer = styled(View)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
`

const SettingsText = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.bold};
`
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
