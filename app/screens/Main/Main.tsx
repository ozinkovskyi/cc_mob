import React, { useEffect } from 'react'
import { SafeAreaView, Text } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { useAppDispatch } from '../../hooks'
import { fetchProfile } from '../../store/slices/profileSlice'
import { fetchConversations } from '../../store/slices/conversationSlice'
import ConversationsList from '../../components/ConversationList/ConversationList'

const StyledContainer = styled(SafeAreaView)`
   flex: 1;
   background-color: ${theme.colors.backdrop};
   align-items: center;
   justify-content: center;
`

const StyledText = styled(Text)`
   font-size: 20px;
   color: ${theme.colors.text};
   display: flex;
   flex-direction: column;
`

const Main = () => {
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchProfile())
      dispatch(fetchConversations())
   }, [])

   return (
      <StyledContainer>
            <ConversationsList/>
      </StyledContainer>
   )
}

export default Main
