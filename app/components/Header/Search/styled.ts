import styled from 'styled-components/native'
import { Animated, Text, TextInput, TouchableOpacity, View } from 'react-native'
import theme from '../../../../theme'
import { SvgXml } from 'react-native-svg'

export const SearchInputEl = styled(
   Animated.createAnimatedComponent(TextInput)
)`
   border-radius: 10px;
   background: ${theme.colors.placeholder};
   color: ${theme.colors.text};
   ${theme.typography.body5};
   height: 36px;
   padding: 8px 16px 8px 42px;
`
export const InputSearchContainer = styled(View)`
   position: relative;
   width: 100%;
   flex-direction: row;
`

export const SearchIcon = styled(SvgXml)`
   position: absolute;
   left: 16px;
   top: 10px;
   z-index: 1;
`

export const ClearIconContainer = styled(TouchableOpacity)`
   right: ${({ positionRight }) => `${positionRight}px`};
   position: absolute;
   top: 9px;
   z-index: 1;
`

export const ClearIcon = styled(SvgXml)``

export const CancelContainer = styled(Animated.View)`
   padding-left: 16px;
   align-items: center;
   justify-content: center;
`

export const CancelText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.typography.body5};
`
