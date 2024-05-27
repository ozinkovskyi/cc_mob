import React from 'react'
import { PrivacyAndSecurityListContainer } from './styled'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import { SCREENS_NAME } from '../../../../constants'
import SettingsItem from '../../Settings/SettingsItem/SettingsItem'
import { SettingsLine } from '../../Settings/SettingsList/styled'

const PrivacyAndSecurityList = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   const schema = [
      {
         label: 'Change Password',
         onPress: () =>
            navigation.navigate(SCREENS_NAME.CHANGE_PASSWORD_STEP_1),
      },
   ]
   return (
      <PrivacyAndSecurityListContainer>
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
      </PrivacyAndSecurityListContainer>
   )
}

export default PrivacyAndSecurityList