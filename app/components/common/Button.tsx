import React from 'react'
import styled from 'styled-components/native'
import { BlurView } from 'expo-blur'
import { Text, TouchableOpacity, View } from 'react-native'
import theme from '../../../theme'
import * as Haptics from 'expo-haptics'
import { SvgXml } from 'react-native-svg'

const BtnWrapper = styled(TouchableOpacity)<{ borderRadius: string }>`
   width: 100%;
   border-radius: ${({ borderRadius }) => borderRadius}px;
   overflow: hidden;
   margin: 6px 0;
`

const BlurWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 14px;
   overflow: hidden;
`

const Btn = styled(View)`
   background: ${({ color }) => (color ? color : 'rgba(54, 54, 54, 0.5)')};
   height: ${({ height }) => (height ? height : '48px')};
   justify-content: center;
   align-items: center;
   flex-direction: row;
   gap: 16px;
`

export const SignButtonText = styled(Text)<{ isDelete: boolean }>`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${({ isDelete }) =>
      isDelete ? theme.colors.error : theme.colors.text};
`

const Button = ({
   onPress,
   title,
   icon = null,
   loading = false,
   style = {},
   borderRadius = '24',
   isDelete = false,
   color = '',
   height = 0,
}) => {
   return (
      <BtnWrapper
         style={style}
         borderRadius={borderRadius}
         onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
            onPress()
         }}
      >
         <BlurWrapper intensity={20}>
            <Btn loading={loading} title={title} color={color} height={height}>
               {icon ? <SvgXml xml={icon} /> : null}
               <SignButtonText isDelete={isDelete}>{title}</SignButtonText>
            </Btn>
         </BlurWrapper>
      </BtnWrapper>
   )
}

export default Button
