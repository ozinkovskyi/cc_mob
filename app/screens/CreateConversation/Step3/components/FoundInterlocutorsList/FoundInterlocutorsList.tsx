import React from 'react'
import styled from 'styled-components/native'
import { Animated, Text, View } from 'react-native'
import { IInterlocutorOption } from '../../../../../models/storeModels/IConveration'
import { useAppSelector } from '../../../../../hooks'
import { getOptionsList } from '../../../../../store/slices/conversationSlice'
import FoundInterlocutorItem from '../FoundInterlocutorItem/FoundInterlocutorItem'
import theme from '../../../../../../theme'
import ScrollView = Animated.ScrollView

export const InterlocutorsListWrapper = styled(View)`
   width: 100%;
`
export const InterlocutorsListContainer = styled(ScrollView)`
   width: 100%;
   max-height: 235px;
`

export const InterlocutorsListTitle = styled(Text)`
   padding: 0 0 10px 10px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

const FoundInterlocutorsList = () => {
   const options = useAppSelector(getOptionsList)

   return (
      <InterlocutorsListWrapper>
         <InterlocutorsListTitle>
            {options.length}{' '}
            {options.length === 1 ? 'match found' : 'matches found'}
         </InterlocutorsListTitle>
         <InterlocutorsListContainer>
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
         </InterlocutorsListContainer>
      </InterlocutorsListWrapper>
   )
}

export default FoundInterlocutorsList
