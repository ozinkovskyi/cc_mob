import { Image, Platform, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../../../theme'

export const PreferenceContentStep1Container = styled(View)`
   flex: 1;
   justify-content: center;
   padding: 0 16px;
`

export const Row = styled(View)`
   flex-direction: row;
   justify-content: space-between;
   margin: 8px 0 0 0;
`

export const CircleImg = styled(Image)<{ size: number }>`
   width: ${({ size }) => `${size}px`};
   height: ${({ size }) => `${size}px`};
   border-radius: ${({ size }) => `${size / 2}px`};
`

export const CircleImgText = styled(Text)`
   ${theme.typography.body7};
   ${theme.fonts.semiBold};
   position: absolute;
   text-align: center;
   width: 100%;
`

export const CircleImgWrapper = styled(View)`
   position: relative;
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
      shadow-radius: 8px;
      background-color: transparent;
    `,
   })}
`
