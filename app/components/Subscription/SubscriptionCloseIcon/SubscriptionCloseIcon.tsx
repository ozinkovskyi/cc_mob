import React from 'react'
import { IconButton } from 'react-native-paper'
import { SvgXml } from 'react-native-svg'
import { closeIco } from '../../Svg/SvgIcons'
import theme from '../../../../theme'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'

const SubscriptionCloseIcon = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   const onPress = () => {
      navigation.goBack()
   }
   return (
      <IconButton
         style={{
            alignSelf: 'flex-end',
            margin: 0,
            padding: 0,
         }}
         icon={() => <SvgXml xml={closeIco} />}
         iconColor={theme.colors.placeholder}
         containerColor={theme.colors.placeholder}
         onPress={onPress}
         size={24}
         mode={'contained'}
      />
   )
}

export default SubscriptionCloseIcon