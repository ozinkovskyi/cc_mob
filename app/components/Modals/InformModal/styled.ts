import styled from 'styled-components/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { BlurView } from 'expo-blur'
import theme from '../../../../theme'
import { LinearGradient } from 'expo-linear-gradient'

export const ModalContainer = styled(View)`
   width: 90%;
   border-radius: 16px;
   background-color: ${theme.colors.surface};
   background: ${theme.colors.surface};
   padding: 24px 16px;
`

export const SecondModalRow = styled(View)`
   border-radius: 14px;
   justify-content: center;
   align-items: center;
`

export const TitleText = styled(Text)`
   text-align: center;
   ${theme.typography.headline3};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`
export const SubtitleText = styled(Text)`
   text-align: center;
   padding: 0 20px;
   ${theme.typography.body5};
   ${theme.fonts.regular};
   color: ${theme.colors.text};
   margin: 0 0 16px 0;
`

export const OkButton = styled(TouchableOpacity)`
   width: 100%;
   height: 46px;
   background: ${theme.colors.accent};
   justify-content: center;
   align-items: center;
   border-radius: 14px;
`

export const OkText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`

export const BlurWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 14px;
   overflow: hidden;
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
   margin: 16px 0;
`
