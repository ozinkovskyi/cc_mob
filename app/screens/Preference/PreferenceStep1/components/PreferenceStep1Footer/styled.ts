import styled from 'styled-components/native'
import { Text, TouchableOpacity, View } from 'react-native'
import theme from '../../../../../../theme'

export const PreferenceStep1FooterContainer = styled(View)`
   margin: 32px 0 0 0;
   padding: 0 16px;
   gap: 16px;
`

export const SkipBtn = styled(TouchableOpacity)``
export const SkipBtnText = styled(Text)`
   ${theme.typography.body4};
   ${theme.fonts.regular};
   color: ${theme.colors.textSecondary};
   text-align: center;
`
