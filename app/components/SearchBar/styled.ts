import styled from 'styled-components/native'
import { Animated, Dimensions, View } from 'react-native'
import theme from '../../../theme'

const screenWidth = Dimensions.get('window').width

export const SearchBarContainer = styled(Animated.View)`
   flex-direction: row;
   align-items: flex-end;
   justify-content: start;
   padding: 0 0 30px 10px;
   min-height: 75px;
   position: relative;
`

export const SearchButtonContainer = styled(View)`
   flex: 1;
   flex-direction: row;
   gap: 8px;
   align-self: center;
   justify-content: space-between;
   padding: 0 8px;
`

export const SearchButtonWrapper = styled(View)`
   flex-direction: row;
   gap: 8px;
   align-self: center;
`

export const Line = styled(View)`
   position: absolute;
   top: 0;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`
