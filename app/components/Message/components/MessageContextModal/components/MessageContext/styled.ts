import styled from 'styled-components/native'
import { Dimensions, TouchableWithoutFeedback, View } from 'react-native'
import theme from '../../../../../../../theme'
import { BlurView } from 'expo-blur'

const windowWidth = Dimensions.get('window').width

export const ActiveMessageWrapper = styled(View)`
   width: ${windowWidth}px;
`

export const MessageContextMenuContainer = styled(BlurView)`
   position: relative;
   border-radius: 16px;
   width: 250px;
   top: 30%;
   left: 30%;
   overflow: hidden;
`
export const BlurWrapper = styled(BlurView)`
   position: absolute;
   width: 100%;
   height: 100%;
`

export const Line = styled(View)`
   width: 250px;
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.placeholder};
`
export const MessageContextWrapper = styled(TouchableWithoutFeedback)`
   z-index: -1;
`
