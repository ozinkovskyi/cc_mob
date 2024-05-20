import { Animated, Platform } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../../theme'

export const AnimatedHomeBtnContainer = styled(Animated.View)`
   height: 50px;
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
   padding: 10px 8px;
   border-radius: 24px;
   border-color: rgba(76, 86, 120, 0.8);
   border-width: 1px;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 0.8;
      shadow-radius: 10px;
      background-color: transparent;
    `,
   })}
`

export const AnimatedHomeBtnText = styled(Animated.Text)`
   ${theme.typography.headline3};
   ${theme.fonts.semiBold};
   color: ${theme.colors.text};
   text-align: center;
`
