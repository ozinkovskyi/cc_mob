import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { SvgXml } from 'react-native-svg'
import { arrowBackIco } from '../../Svg/SvgIcons'
import { BackButtonContainer, CancelButtonText } from './styled'

interface Props {
   label?: string
   isArrow?: boolean
   onPress?: any
}

const BackButton: React.FC<Props> = ({
   label = '',
   isArrow = false,
   onPress = null,
}) => {
   const navigation = useNavigation()

   const handlePress = () => {
      onPress ? onPress() : navigation.goBack()
   }
   return (
      <BackButtonContainer onPress={handlePress}>
         {isArrow ? <SvgXml xml={arrowBackIco} /> : ''}
         <CancelButtonText>{label}</CancelButtonText>
      </BackButtonContainer>
   )
}

export default BackButton
