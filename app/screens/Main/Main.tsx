import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { fetchProfile } from '../../store/slices/profileSlice'
import { fetchConversations } from '../../store/slices/conversationSlice'
import BottomNavigationBar from '../../navigation/BottomNavigationBar/BottomNavigationBar'
import { selectIsAuth } from '../../store/slices/userSlice'

const Main = () => {
   const isAuth = useAppSelector(selectIsAuth)
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchProfile())
      dispatch(fetchConversations())
   }, [dispatch])

   return <BottomNavigationBar />
}

export default Main
