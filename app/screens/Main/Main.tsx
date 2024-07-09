import React, { useEffect } from 'react'
import { useAppDispatch } from '../../hooks'
import { fetchProfile } from '../../store/slices/profileSlice'
import { fetchConversations } from '../../store/slices/conversationSlice'
import BottomNavigationBar from '../../navigation/BottomNavigationBar/BottomNavigationBar'
import { fetchUser } from '../../store/slices/userSlice'

const Main = () => {
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchUser())
      dispatch(fetchProfile())
      dispatch(fetchConversations())
   }, [dispatch])

   return <BottomNavigationBar />
}

export default Main
