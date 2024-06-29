import styled from 'styled-components/native'
import { Dimensions, Text, View } from 'react-native'
import theme from '../../../../../theme'

const { width: viewportWidth } = Dimensions.get('window')

export const GuidedTourSlideContentContainer = styled(View)`
   width: 100%;
   flex: 1;
`

export const GuidedTourSlideContainer = styled(View)`
   flex: 1;
   height: 100%;
   width: ${viewportWidth}px;
   justify-content: space-between;
   align-items: center;
   padding: 16px;
   background: ${theme.colors.background};
`

export const GuidedTourSlideBottom = styled(View)`
   justify-content: space-between;
   width: 100%;
`
export const GuidedTourSlideTitle = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.extraBold};
   text-align: left;
   align-self: start;
   padding: 0 0 24px 0;
`
export const GuidedTourSlideText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   text-align: left;
`
