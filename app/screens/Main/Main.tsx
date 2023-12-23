import React, { useEffect } from 'react'
import { SafeAreaView, Text } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { fetchProfile, selectProfile } from '../../store/slices/profileSlice'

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
   const { username, avatar } = useAppSelector(selectProfile)
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchProfile())
   }, [])

   return (
      <StyledContainer>
         <StyledText>
            <Text>Believe in yourself {username}</Text>
         </StyledText>
      </StyledContainer>
   )
}

export default Main
