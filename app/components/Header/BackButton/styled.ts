import styled from 'styled-components/native'
import theme from '../../../../theme'
import { Text, TouchableOpacity } from 'react-native'

export const CancelButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
`

export const BackButtonContainer = styled(TouchableOpacity)`
   flex-direction: row;
   align-items: center;
`
