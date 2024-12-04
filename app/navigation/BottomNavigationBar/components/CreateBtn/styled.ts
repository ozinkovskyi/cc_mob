import styled from 'styled-components/native'
import { Animated, Platform } from 'react-native'
import theme from '../../../../../theme'
import { Button } from 'react-native-paper'

export const CreateBtnWrapper = styled(Animated.View)`
   margin: -8px 16px 0 16px;
   display: flex;
   width: 68px;
   height: 56px;
   justify-content: center;
   align-items: center;
   flex-shrink: 0;
   border-radius: 14px;
   background-color: ${theme.colors.surface};
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 1;
      shadow-radius: 7px;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

export const CreateBtnContainer = styled(Button)`
   width: 100%;
   border-radius: 14px;
   border: 1px solid #c5c0ef;
   align-items: center;
   justify-content: center;
   background-color: ${theme.colors.background};
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 1;
      shadow-radius: 4px;
      background-color: transparent;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

export const GlowEffect = styled(Animated.View)`
   margin: 0;
   padding: 4px 0 0 0;
   flex: 1;
   align-items: center;
   justify-content: center;
`
