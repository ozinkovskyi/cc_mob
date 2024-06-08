import styled from 'styled-components/native'
import { Dimensions, SafeAreaView } from 'react-native'
import theme from '../../../theme'

const { height: viewportHeight } = Dimensions.get('window')
export const GuidedTourContainer = styled(SafeAreaView)`
   background-color: ${theme.colors.background};
   padding: 40px 20px 48px 20px;
   flex: 1;
   align-items: center;
   justify-content: space-between;
   height: ${viewportHeight}px;
`

