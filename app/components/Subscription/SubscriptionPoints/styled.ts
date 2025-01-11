import styled from 'styled-components/native'
import theme from '../../../../theme'
import { LinearGradient } from 'expo-linear-gradient'

export const SubscriptionPointsContainer = styled.View`
   flex: 1;
   margin: 32px 0 0 0;
`

export const SubscriptionPointsTitle = styled.Text`
   ${theme.typography.headline1};
   ${theme.fonts.extraBold};
   text-align: center;
   justify-content: center;

   margin: 0 0 16px 0;
`
export const SubscriptionPointsSubTitle = styled.Text`
   ${theme.typography.body5};
   color: ${theme.colors.text};
   text-align: center;
`

export const GradientLine = styled(LinearGradient).attrs({
   colors: [
      'rgba(34, 34, 34, 0.22)',
      'rgba(48, 47, 47, 0.90)',
      'rgba(48, 47, 47, 0.90)',
      'rgba(34, 34, 34, 0.22)',
   ],
   start: { x: 0, y: 0.5 }, // Start of the gradient (left)
   end: { x: 1, y: 0.5 }, // End of the gradient (right)
   locations: [0, 0.21, 0.81, 0.9583], // Stops for the gradient colors
})`
   width: 80%;
   height: 2px;
   flex-shrink: 0;
   align-self: center;
   margin: 32px 0;
`

export const BalancePointContainer = styled.View`
   margin: 0 0 40px 0;
   flex-direction: row;
   justify-content: space-between;
`

export const BalancePointText = styled.Text`
   ${theme.typography.body5};
   color: ${theme.colors.text};
   ${theme.fonts.bold};
`
