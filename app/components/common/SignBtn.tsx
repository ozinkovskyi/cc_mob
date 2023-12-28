import React from 'react'
import { Button } from 'react-native-paper'
import styled from 'styled-components/native'
import { BlurView } from 'expo-blur'

const SignBtnWrapper = styled(BlurView)`
   width: 85%;
   border-radius: 24px;
   overflow: hidden;
   margin: 6px 0;
`

const SignButton = styled(Button).attrs({
   contentStyle: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderRadius: 16,
      height: 48,
   },
})`
   width: 100% ;
`

const SignBtn = ({ onPress, title, icon = '' }) => (
   <SignBtnWrapper intensity={80}>
      <SignButton onPress={onPress} icon={icon}>{title}</SignButton>
   </SignBtnWrapper>
)

export default SignBtn
