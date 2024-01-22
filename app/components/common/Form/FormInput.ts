import theme from '../../../../theme'
import styled from 'styled-components/native'
import { TextInput } from 'react-native-paper'

export const FormInput = styled(TextInput)`
   margin-bottom: 10px;
   background: ${theme.colors.surfaceSecondary};
   border-radius: 24px;
`
