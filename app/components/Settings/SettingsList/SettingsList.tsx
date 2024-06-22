import React from 'react'
import { SettingsLine, SettingsListContainer } from './styled'
import { SCREENS_NAME } from '../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import SettingsItem from '../SettingsItem/SettingsItem'
import { useTranslation } from 'react-i18next'

const SettingsList = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { t } = useTranslation()

   const schema = [
      {
         label: t('screens.settings.list.profile'),
         onPress: () => navigation.navigate(SCREENS_NAME.PROFILE),
      },
      {
         label: t('screens.settings.list.privacy_and_security'),
         onPress: () => navigation.navigate(SCREENS_NAME.PRIVACY_AND_SECURITY),
      },
      {
         label: t('screens.settings.list.language'),
         onPress: () => navigation.navigate(SCREENS_NAME.LANGUAGE),
      },
      {
         label: t('screens.settings.list.report_bug'),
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
