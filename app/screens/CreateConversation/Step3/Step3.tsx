import React from 'react'
import FoundInterlocutorsList from './components/FoundInterlocutorsList/FoundInterlocutorsList'
import { CreateConversationListContainer, ImageContainer } from './styled'
import bgImg from '../../../assets/img/bg2.png'

const Step3 = () => {
   return (
      <CreateConversationListContainer>
         <ImageContainer source={bgImg}>
            <FoundInterlocutorsList />
         </ImageContainer>
      </CreateConversationListContainer>
   )
}

export default Step3
