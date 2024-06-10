import { Dimensions, SafeAreaView } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../theme'

const { height } = Dimensions.get('window')

export const PreferenceStep1Container = styled(SafeAreaView)`
   background-color: ${theme.colors.background};
   flex: 1;
   justify-content: space-between;
   height: ${height}px;
`
