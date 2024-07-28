import styled from 'styled-components/native'
import { Animated, Platform, TouchableOpacity, View } from 'react-native'
import theme from '../../../../../theme'

export const PreferenceButtonContainer = styled(TouchableOpacity)<{
   isDisabled: boolean
}>`
   height: 52px;
   position: relative;
   border: ${({ isDisabled }) =>
      isDisabled ? '1px solid #7A7A7A' : '1px solid #c5c0ef'};
   border-radius: 24px;
   align-items: center;
   justify-content: center;
   overflow: hidden;
   background-color: transparent;
   transition: border 1s;

   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 2px 4px;
      shadow-opacity: 1;
      shadow-radius: 5px;
      background-color: transparent;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

export const GlowEffect = styled(Animated.View)`
   padding: 10px 18px;
   border-radius: 24px;
   border-color: rgba(76, 86, 120, 0.8);
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 0.8;
      shadow-radius: 0px;
      background-color: transparent;
    `,
   })}
`

export const PreferenceBtnText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
   color: ${theme.colors.text};
   text-align: center;
`

export const LoadingWrapper = styled(View)`
   flex-direction: row;
   width: 100%;
`
export const LoadingText = styled(PreferenceBtnText)`
   width: auto;
   text-align: left;
`
export const DotsText = styled(PreferenceBtnText)`
   width: 21px;
   text-align: left;
`
