import React from 'react'
import styled from 'styled-components/native'
import theme from '../../../../theme'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity } from 'react-native'
import { SvgXml } from 'react-native-svg'

const CancelButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
`

const BackButtonContainer = styled(TouchableOpacity)`
   flex-direction: row;
   align-items: center;
`

const ArrowBack = `
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
  <path d="M0 8.61C0 8.94078 0.126475 9.22291 0.389153 9.47586L7.97763 16.8989C8.18193 17.113 8.45434 17.22 8.76566 17.22C9.39803 17.22 9.8942 16.7336 9.8942 16.0915C9.8942 15.7801 9.76773 15.498 9.55369 15.284L2.71434 8.61L9.55369 1.93603C9.76773 1.71227 9.8942 1.43014 9.8942 1.11881C9.8942 0.486441 9.39803 0 8.76566 0C8.45434 0 8.18193 0.107017 7.97763 0.321051L0.389153 7.74414C0.126475 7.99708 0.00972881 8.27922 0 8.61Z" fill="white"/>
</svg>`

const BackButton = ({ label = '', isArrow = false }) => {
   const navigation = useNavigation()
   return (
      <BackButtonContainer onPress={() => navigation.goBack()}>
         {isArrow ? <SvgXml xml={ArrowBack} /> : ''}
         <CancelButtonText>{label}</CancelButtonText>
      </BackButtonContainer>
   )
}

export default BackButton
