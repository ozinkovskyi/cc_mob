import React, { memo } from 'react'
import { Dimensions, View } from 'react-native'
import styled from 'styled-components/native'
import { Text } from 'react-native-paper'
import theme from '../../../../theme'
import { getSelectedInterlocutorName } from '../../../store/slices/conversationSlice'
import { useAppSelector } from '../../../hooks'
import BackButton from '../BackButton/BackButton'
import SearchBtn from './components/SearchBtn/SearchBtn'
import { truncateStr } from '../../../utils'

const screenWidth = Dimensions.get('window').width

const ConversationHeaderContainer = styled(View)`
   height: 102px;
   position: relative;
   align-items: center;
   align-content: center;
   padding: 0 12px;
   background: ${theme.colors.background};
`

const ConversationHeaderRow = styled(View)`
   padding: 52px 0 0 0;
   flex: 1;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   width: 100%;
`
const ConversationHeaderNameWrapper = styled(View)``
const ConversationHeaderName = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   text-align: center;
`

const BtnWrapper = styled(View)`
   margin-right: -18px;
`

const ConversationHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

const ConversationHeader = memo(() => {
   const name = useAppSelector(getSelectedInterlocutorName)

   return (
      <ConversationHeaderContainer>
         <ConversationHeaderRow>
            <BackButton label={'Back'} isArrow={true} />
            <ConversationHeaderNameWrapper>
               <ConversationHeaderName>
                  {truncateStr(name, 30)}
               </ConversationHeaderName>
            </ConversationHeaderNameWrapper>
            <BtnWrapper>
               <SearchBtn />
            </BtnWrapper>
         </ConversationHeaderRow>
         <ConversationHeaderLine />
      </ConversationHeaderContainer>
   )
})

export default ConversationHeader
