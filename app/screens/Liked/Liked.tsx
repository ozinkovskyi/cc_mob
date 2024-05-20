import React, { useEffect } from 'react'
import LikedEmpty from '../../components/LikedEmpty/LikedEmpty'
import LikedMessage from '../../components/LikedMessage/LikedMessage'
import { useAppDispatch, useAppSelector } from '../../hooks'
import {
   fetchLikedMessages,
   getLikedMessages,
} from '../../store/slices/likedSlice'
import { LikedContainer } from './styled'

const Liked = () => {
   const likedList = useAppSelector(getLikedMessages)
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchLikedMessages())
   }, [dispatch])

   if (!likedList.length) return <LikedEmpty />

   return (
      <LikedContainer>
         {likedList.map(msg => (
            <LikedMessage key={msg.id} {...msg} />
         ))}
      </LikedContainer>
   )
}

export default Liked
