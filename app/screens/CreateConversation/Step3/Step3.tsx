import React from 'react'
import theme from '../../../../theme'
import { View } from 'react-native'
import styled from 'styled-components/native'
import FoundInterlocutorsList from './components/FoundInterlocutorsList/FoundInterlocutorsList'

const CreateConversationListContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-around;
`

const Step3 = () => {
   return (
      <CreateConversationListContainer>
         <FoundInterlocutorsList />
      </CreateConversationListContainer>
   )
}

export default Step3
