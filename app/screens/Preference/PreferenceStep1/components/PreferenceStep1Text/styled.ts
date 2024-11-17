import styled from 'styled-components/native'
import { Text, View } from 'react-native'
import theme from '../../../../../../theme'

export const PreferenceStep1TextContainer = styled(View)`
   justify-content: space-between;
   padding: 0 16px;
`
export const PreferenceStep1Title = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.extraBold};
   text-align: center;
   align-self: start;
   margin: 0 0 24px 0;
   width: 100%;
`
export const PreferenceStep1TSubtitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   text-align: center;
`
