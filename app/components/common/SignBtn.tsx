import React from 'react'
import { Button } from 'react-native-paper'
import styled from 'styled-components/native'
import { BlurView } from 'expo-blur'
import { Text } from 'react-native'
import theme from '../../../theme'

const SignBtnWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 24px;
   overflow: hidden;
   margin: 6px 0;
`

const SignButton = styled(Button).attrs({
   contentStyle: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      height: 48,
   },
})`
   width: 100%;
`

export const SignButtonText = styled(Text)`
    ${theme.typography.body1};
    ${theme.fonts.bold};
`
const SignBtn = ({ onPress, title, icon = '' }) => (
   <SignBtnWrapper intensity={80}>
      <SignButton onPress={onPress} icon={icon}><SignButtonText>{title}</SignButtonText></SignButton>
   </SignBtnWrapper>
)

export default SignBtn
