import styled from 'styled-components/native'
import { Animated, Platform, Text } from 'react-native'
import theme from '../../../../theme'

export const SubscriptionIconWrapper = styled(Animated.View)`
   width: 58px;
   height: 58px;
   border-radius: 50%;
   background-color: ${theme.colors.background};
   position: absolute;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 2px 4px;
      shadow-opacity: 1;
      shadow-radius: 16px;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

export const SubscriptionIconContainer = styled(Animated.View)`
   height: 58px;
   width: 58px;
   border-radius: 50%;
   border: 1px solid #c5c0ef;
   align-items: center;
   justify-content: center;
   overflow: hidden;
   background-color: ${theme.colors.background};
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 2px 4px;
      shadow-opacity: 1;
      shadow-radius: 15px;
      background-color: transparent;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

export const GlowEffect = styled(Animated.View)`
   flex: 1;
   gap: 2px;
   flex-direction: row;
   align-items: center;
   justify-content: center;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 1;
      shadow-radius: 18px;
      background-color: transparent;
    `,
   })}
`

export const SubscriptionLabelContainer = styled(Animated.View)`
   position: absolute;
   top: 48px;
   left: -6px;
   flex: 1;
   border-radius: 24px;
   background: #4c5578;
   padding: 4px 8px;
   align-items: center;
   align-content: center;
   height: 26px;
`
export const SubscriptionLabelText = styled(Text)`
   width: 100%;
   ${theme.typography.body6};
   color: ${theme.colors.text};
   ${theme.fonts.bold};
   text-align: center;
   align-self: stretch;
   flex: 1;
`
