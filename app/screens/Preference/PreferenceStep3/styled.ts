import { Dimensions, SafeAreaView, Text } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../theme'

const { height } = Dimensions.get('window')

export const PreferenceStep3Container = styled(SafeAreaView)`
   background-color: ${theme.colors.background};
   flex: 1;
   justify-content: space-between;
   height: ${height}px;
`

export const PreferenceStep3Title = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.extraBold};
   text-align: center;
   align-self: center;
   margin: 16px 0 24px 0;
`
