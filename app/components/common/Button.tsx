import React from 'react'
import styled from 'styled-components/native'
import { BlurView } from 'expo-blur'
import { Text, TouchableOpacity, View } from 'react-native'
import theme from '../../../theme'
import * as Haptics from 'expo-haptics'
import { MaterialCommunityIcons } from '@expo/vector-icons'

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
   background: rgba(54, 54, 54, 0.5);
   height: 48px;
   justify-content: center;
   align-items: center;
`

export const SignButtonText = styled(Text)<{ isDelete: boolean }>`
   ${theme.typography.body1};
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
}) => {
   const iconComponent = icon
      ? () => (
           <MaterialCommunityIcons
              name={icon}
              size={24}
              color={theme.colors.text}
              style={{ marginBottom: 5, marginRight: 4 }}
           />
        )
      : null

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
            <Btn icon={iconComponent} loading={loading} title={title}>
               <SignButtonText isDelete={isDelete}>{title}</SignButtonText>
            </Btn>
         </BlurWrapper>
      </BtnWrapper>
   )
}

export default Button
