import styled from 'styled-components/native'
import theme from '../../../../../../theme'
import { Animated, Platform } from 'react-native'

export const SubscriptionPointsOptionsContainer = styled.View`
   display: flex;
   flex-direction: column;
   gap: 16px;
`

export const SubscriptionOption = styled.TouchableOpacity<{
   isHighlight: boolean
}>`
   display: flex;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   border: 1px solid
      ${({ isHighlight }) =>
         isHighlight ? theme.colors.accentSecondary : theme.colors.placeholder};
   border-radius: 8px;
   padding: 8px 16px;
   position: relative;
   ${({ isHighlight }) =>
      isHighlight &&
      `
      shadow-color: #4c5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 1;
      shadow-radius: 12px;
   `}
`

export const OptionTextWrapper = styled.View`
   padding: 12px 0;
   width: 100%;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

export const OptionTitle = styled.Text`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`

export const OptionPrice = styled.Text`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`

export const BadgeText = styled.Text`
   ${theme.typography.body3};
   ${theme.fonts.bold};
   color: ${theme.colors.onPrimary};
`

export const BadgeContainer = styled.View`
   background-color: ${theme.colors.background};
   position: absolute;
   top: -12px;
   right: -6px;
   box-shadow: 0 0 12px #4c5678;
   border-radius: 40px;
   align-items: center;
   justify-content: center;
`

export const Badge = styled.View`
   height: 28px;
   align-items: center;
   border-radius: 40px;
   padding: 4px 8px;

   border: 1px solid #c5c0ef;
   justify-content: center;
   overflow: hidden;
   background-color: ${theme.colors.surface};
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