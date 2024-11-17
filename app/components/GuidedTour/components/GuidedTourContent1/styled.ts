import { Animated, Dimensions, Image, Platform, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../../theme'

const screenWidth = Dimensions.get('window').width

export const GuidedTourContent1Container = styled(View)`
   flex: 1;
   justify-content: center;
   position: relative;
   border: none;
   overflow: hidden;
`

export const CircleImg = styled(Image)<{ size: number }>`
   width: ${({ size }) => `${size}px`};
   height: ${({ size }) => `${size}px`};
   border-radius: ${({ size }) => `${size / 2}px`};
`

export const CircleImgText = styled(Text)`
   ${theme.typography.body7};
   ${theme.fonts.semiBold};
   padding: 0 8px;
   position: absolute;
   text-align: center;
   width: 100%;
`
export const AnimatedRow = styled(Animated.View)`
   flex-direction: row;
   justify-content: space-between;
   margin: 8px 0 0 0;
   border: none;
`

export const CircleImgWrapper = styled(View)`
   position: absolute;
   left: ${screenWidth / 2 - 85}px;
   align-items: center;
   justify-content: center;
`

export const GlowEffect = styled(View)`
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
