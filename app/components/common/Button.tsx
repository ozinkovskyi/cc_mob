import React from 'react'
import { Button as ParerButton } from 'react-native-paper'
import styled from 'styled-components/native'
import { BlurView } from 'expo-blur'
import { Text } from 'react-native'
import theme from '../../../theme'

const BtnWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 24px;
   overflow: hidden;
   margin: 6px 0;
`

const Btn = styled(ParerButton).attrs({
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
const Button = ({ onPress, title, icon = '', loading = false }) => (
   <BtnWrapper intensity={80}>
      <Btn onPress={onPress} icon={icon} loading={loading}>
         <SignButtonText>{title}</SignButtonText>
      </Btn>
   </BtnWrapper>
)

export default Button
