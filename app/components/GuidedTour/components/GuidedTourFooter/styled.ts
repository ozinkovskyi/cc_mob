import styled from 'styled-components/native'
import { Animated, Platform, Text, TouchableOpacity, View } from 'react-native'
import theme from '../../../../../theme'

export const GuidedTourFooterContainer = styled(View)`
   height: 44px;
   position: absolute;
   flex-direction: row;
   justify-content: space-between;
   align-items: center;
   width: 100%;
   bottom: 0;
`

export const SkipBtn = styled(TouchableOpacity)``
export const SkipBtnText = styled(Text)`
   ${theme.typography.body4};
   ${theme.fonts.regular};
   color: ${theme.colors.textSecondary};
`

export const GetStartedBtn = styled(TouchableOpacity)`
   height: 44px;
   position: relative;
   border: 1px solid #c5c0ef;
   border-radius: 24px;
   align-items: center;
   justify-content: center;
   overflow: hidden;
   background-color: transparent;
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

export const GetStartedBtnText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
   color: ${theme.colors.text};
   text-align: center;
`
