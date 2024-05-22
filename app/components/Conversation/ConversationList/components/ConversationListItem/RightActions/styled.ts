import styled from 'styled-components/native'
import { Animated, TouchableOpacity } from 'react-native'
import theme from '../../../../../../../theme'

export const ActionContainer = styled(Animated.View)`
   height: 76px;
   flex-direction: row;
   overflow: hidden;
`

export const ActionButton = styled(TouchableOpacity)`
   width: 74px;
   align-items: center;
   justify-content: center;
   background-color: transparent;
`

export const ActionDeleteText = styled(Animated.Text)`
   padding: 6px 0 0 0;
   text-align: center;
   ${theme.typography.body6};
   color: ${theme.colors.text};
`

export const ActionPinText = styled(ActionDeleteText)`
   padding: 2px 0 0 0;
`

export const DeleteAction = styled(ActionButton)`
   padding-top: 10px;
   background-color: ${theme.colors.error};
`

export const PinAction = styled(ActionButton)`
   padding-top: 8px;
   background-color: ${theme.colors.accentSecondary};
`
