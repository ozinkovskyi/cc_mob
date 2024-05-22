import { Animated, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../../../../theme'
import { TouchableRipple } from 'react-native-paper'

export const LeftActionsContainer = styled(
   Animated.createAnimatedComponent(TouchableRipple)
)`
   flex-direction: row;
   align-items: center;
   justify-content: center;
   padding: 0 0 0 4px;
   overflow: hidden;
`

export const CheckboxWrapper = styled(View)`
   margin: 5px 0 0 0;
   border: ${({ checked }) =>
      checked ? 'transparent' : `1px solid ${theme.colors.secondary}`};
   border-radius: 50%;
   background-color: ${({ checked }) =>
      checked ? theme.colors.accent : 'transparent'};
`
