import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import {
   clearError,
   getSelectedInterlocutor,
   selectInterlocutor,
   setIsDisabled,
} from '../../../../../store/slices/conversationSlice'
import InterlocutorAvatar from '../../../../../components/common/Avatar/Avatar'
import { stringAvatar } from '../../../../../utils'
import {
   DescriptionContainer,
   FoundInterlocutorContainer,
   FoundInterlocutorItemContent,
   LastMessageText,
   MessageTitleText,
} from './styled'

const FoundInterlocutorItem = ({ id, name, description, img = '' }) => {
   const dispatch = useAppDispatch()
   const selectedInterlocutor = useAppSelector(getSelectedInterlocutor)
   const isSelected = id === selectedInterlocutor.id
   const { label } = stringAvatar(name)

   const handlePress = async () => {
      dispatch(clearError())
      dispatch(selectInterlocutor({ name, description, id }))
      dispatch(setIsDisabled(false))
   }
   useEffect(() => {
      return () => {
         dispatch(setIsDisabled(true))
      }
   }, [dispatch])
   return (
      <FoundInterlocutorContainer isSelected={isSelected} onPress={handlePress}>
         <InterlocutorAvatar img={img} label={label} />
         <FoundInterlocutorItemContent isSelected={isSelected}>
            <DescriptionContainer>
               <MessageTitleText>{name}</MessageTitleText>
            </DescriptionContainer>
            <LastMessageText numberOfLines={2}>
               {description.length < 45 ? `${description}\n` : description}
            </LastMessageText>
         </FoundInterlocutorItemContent>
      </FoundInterlocutorContainer>
   )
}

export default FoundInterlocutorItem
