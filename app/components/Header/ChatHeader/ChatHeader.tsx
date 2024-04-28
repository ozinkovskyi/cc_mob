import React from 'react'
import { Dimensions, View } from 'react-native'
import styled from 'styled-components/native'
import { Text } from 'react-native-paper'
import CreateButton from '../CreateButton/CreateButton'
import theme from '../../../../theme'
import SearchInput from '../Search/Search'

const screenWidth = Dimensions.get('window').width

const ChatHeaderContainer = styled(View)`
   position: relative;
   flex: 1;
   align-items: center;
   align-content: center;
`

const ChatHeaderFirstRow = styled(View)`
   width: 100%;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

const ChatHeaderSecondRow = styled(View)`
   align-items: center;
   width: 100%;
`

const ChatHeaderText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`
const ChatEditText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
`

const CreateBtnWrapper = styled(View)`
   margin-right: -16px;
`

const ChatHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

const ChatHeader = () => {
   return (
      <ChatHeaderContainer>
         <ChatHeaderFirstRow>
            <ChatEditText>Edit</ChatEditText>
            <ChatHeaderText>Chats</ChatHeaderText>
            <CreateBtnWrapper>
               <CreateButton />
            </CreateBtnWrapper>
         </ChatHeaderFirstRow>
         <ChatHeaderSecondRow>
            <SearchInput />
         </ChatHeaderSecondRow>
         <ChatHeaderLine />
      </ChatHeaderContainer>
   )
}

export default ChatHeader
