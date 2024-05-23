import { Animated, View } from 'react-native'
import styled from 'styled-components/native'
import { TouchableRipple } from 'react-native-paper'
import theme from '../../../../../../theme'

export const LikedLeftActionsContainer = styled(
   Animated.createAnimatedComponent(TouchableRipple)
)`
   flex-direction: row;
   align-items: center;
   padding: 0 4px 0 0;
   overflow: hidden;
`

export const CheckboxWrapper = styled(View)`
   margin: 0 0 14px 0;
   border: ${({ checked }) =>
      checked ? 'transparent' : `1px solid ${theme.colors.secondary}`};
   border-radius: 50%;
   background-color: ${({ checked }) =>
      checked ? theme.colors.accent : 'transparent'};
`
