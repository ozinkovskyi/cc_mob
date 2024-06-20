import React from 'react'
import { IInterlocutorOption } from '../../../../../models/storeModels/IConveration'
import {
   InterlocutorsListContainer,
   InterlocutorsListTitle,
   InterlocutorsListWrapper,
} from './styled'
import FoundInterlocutorItem from '../../../../CreateConversation/Step3/components/FoundInterlocutorItem/FoundInterlocutorItem'
import { useAppSelector } from '../../../../../hooks'
import {
   getOptionsList,
   selectConversationError,
} from '../../../../../store/slices/conversationSlice'
import { ErrorText } from '../../../../CreateConversation/Step3/components/FoundInterlocutorsList/styled'

const PreferenceInterlocutorsList = () => {
   const options = useAppSelector(getOptionsList)
   const error = useAppSelector(selectConversationError)
   console.log(error, 'error')
   return (
      <InterlocutorsListWrapper>
         <InterlocutorsListTitle>
            {options.length}{' '}
            {options.length === 1 ? 'match found' : 'matches found'}
         </InterlocutorsListTitle>
         <InterlocutorsListContainer>
            {options.map((conversation: IInterlocutorOption) => (
               <React.Fragment key={conversation.id}>
                  <FoundInterlocutorItem {...conversation} />
               </React.Fragment>
            ))}
         </InterlocutorsListContainer>
         {error && <ErrorText>{error}</ErrorText>}
      </InterlocutorsListWrapper>
   )
}

export default PreferenceInterlocutorsList
