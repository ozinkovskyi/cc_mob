import styled from 'styled-components/native'
import { Text, View } from 'react-native'
import theme from '../../../../../../theme'

export const PreferenceStep2TagsContainer = styled(View)`
   flex: 1;
   flex-direction: row;
   flex-wrap: wrap;
   gap: 8px;
   padding: 0 16px;
`

export const PreferenceStep2TagsHintText = styled(Text)`
   margin: 32px 0 0 0;
   ${theme.typography.body4};
   ${theme.fonts.regular};
   color: ${theme.colors.textSecondary};
`

export const PreferenceButtonWrapper = styled(View)`
   width: 100%;
   padding: 0 16px;
   margin: 0 0 24px 0;
`
