import React from 'react'
import { SettingsLine, SettingsListContainer } from './styled'
import { SCREENS_NAME } from '../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import SettingsItem from '../SettingsItem/SettingsItem'

const SettingsList = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   const schema = [
      {
         label: 'Profile',
         onPress: () => navigation.navigate(SCREENS_NAME.PROFILE),
      },
      {
         label: 'Privacy and Security',
         onPress: () => navigation.navigate(SCREENS_NAME.PRIVACY_AND_SECURITY),
      },
      {
         label: 'Language',
         onPress: () => navigation.navigate(SCREENS_NAME.LANGUAGE),
      },
      {
         label: 'Report bug',
         onPress: () => navigation.navigate(SCREENS_NAME.REPORT_BUG),
      },
   ]

   return (
      <SettingsListContainer>
         {schema.map((item, index) => (
            <React.Fragment key={index}>
               <SettingsItem
                  label={item.label}
                  onPress={item.onPress}
                  isArrow={true}
               />
               {index < schema.length - 1 && <SettingsLine />}
            </React.Fragment>
         ))}
      </SettingsListContainer>
   )
}

export default SettingsList
