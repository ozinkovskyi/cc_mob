import React from 'react'
import { Button as ParerButton } from 'react-native-paper'
import styled from 'styled-components/native'
import { BlurView } from 'expo-blur'
import { Text, TouchableOpacity } from 'react-native'
import theme from '../../../theme'
import * as Haptics from 'expo-haptics'

const BtnWrapper = styled(TouchableOpacity)`
   width: 100%;
   border-radius: 24px;
   overflow: hidden;
   margin: 6px 0;
`

const BlurWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 24px;
   overflow: hidden;
`

const Btn = styled(ParerButton).attrs({
   contentStyle: {
      backgroundColor: 'rgba(54, 54, 54, 0.50)',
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
   <BtnWrapper
      onPress={() => {
         Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
         onPress()
      }}
   >
      <BlurWrapper intensity={20}>
         <Btn icon={icon} loading={loading}>
            <SignButtonText>{title}</SignButtonText>
         </Btn>
      </BlurWrapper>
   </BtnWrapper>
)

export default Button
