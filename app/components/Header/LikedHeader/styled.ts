import styled from 'styled-components/native'
import { Animated, Dimensions, Text, View } from 'react-native'
import theme from '../../../../theme'

export const screenWidth = Dimensions.get('window').width

export const LikedHeaderContainer = styled(View)`
   position: relative;
   flex: 1;
   align-items: center;
   align-content: center;
`

export const Row = styled(View)`
   width: 100%;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

export const LikedHeaderText = styled(Text)`
   position: absolute;
   right: 42%;
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const CreateBtnWrapper = styled(View)`
   margin-right: -16px;
`

export const LikedHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

export const AnimatedText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isEdit, isDisabled }) =>
      isEdit && isDisabled
         ? theme.colors.textSecondary
         : isEdit
           ? theme.colors.error
           : theme.colors.text};
`

export const DoneWrapper = styled(Animated.createAnimatedComponent(View))`
   margin: 0 0 12px 0;
   height: 40px;
   align-items: center;
   justify-content: flex-end;
   padding: 0 0 2px 0;
`

export const DoneText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
`
