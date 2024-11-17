import { Animated, Dimensions, Image, Platform, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../../../theme'

const screenWidth = Dimensions.get('window').width

export const PreferenceContentStep1Container = styled(View)`
   width: 100%;
   padding: 0 16px;
   margin: 0 0 24px 0;
   position: relative;
   border: none;
   overflow: hidden;
`

export const AnimatedRow = styled(Animated.View)`
   flex-direction: row;
   justify-content: space-between;
   margin: 8px 0 0 0;
   border: none;
`

export const CircleImg = styled(Image)<{ size: number }>`
   width: ${({ size }) => `${size}px`};
   height: ${({ size }) => `${size}px`};
   border-radius: ${({ size }) => `${size / 2}px`};
`

export const CircleImgText = styled(Text)`
   padding: 0 8px;
   ${theme.typography.body7};
   ${theme.fonts.semiBold};
   position: absolute;
   text-align: center;
   width: 100%;
`

export const CircleImgWrapper = styled(View)`
   position: absolute;
   left: ${screenWidth / 2 - 70}px;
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
