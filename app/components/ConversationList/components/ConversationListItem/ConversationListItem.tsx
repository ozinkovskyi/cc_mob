import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import styled from 'styled-components/native'
import { Text, TouchableRipple } from 'react-native-paper'
import theme from '../../../../../theme'
import { Animated, View } from 'react-native'
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler'
import { formattedDate, stringAvatar } from '../../../../utils'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import InterlocutorAvatar from '../../../Avatar/Avatar'
import RightActions from './RightActions/RightActions'
import { SCREENS_NAME } from '../../../../../constants'
import DeleteModal from '../../../Modals/DeleteModal/DeleteModal'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import {
   getIsEdit,
   getPinnedConversation,
   pinConversation,
   removeConversation,
   selectInterlocutor,
   selectPinnedConversation,
   unpinConversation,
} from '../../../../store/slices/conversationSlice'
import { SvgXml } from 'react-native-svg'
import LeftActions from './LeftActions/LeftActions'
import { IConversation } from '../../../../models/storeModels/IConveration'

const ConversationListItemContainer = styled(View)`
   flex-direction: row;
   align-items: stretch;
   padding: 10px 10px 0 10px;
`

const ConversationListItemContent = styled(View)`
   flex: 1;
   border-bottom-width: 1px;
   min-height: 67px;
   border-color: ${theme.colors.surface};
   padding: 0 0 10px 0;
`

const LastMessageContainer = styled(View)`
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

const MessageTitleText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

const LastMessageText = styled(Text)`
   color: ${theme.colors.textSecondary};
   padding: ${({ isPinned }) => (isPinned ? '0 30px 0 0' : '0')};
`

const LastMessageWrapper = styled(View)`
   position: relative;
   flex: 1;
   flex-direction: row;
`

const PinWrapper = styled(View)`
   position: absolute;
   top: 2px;
   right: 0;
`

const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
`

const ConversationListItemWrapper = styled(GestureHandlerRootView)`
   flex: 1;
`

const ConversationListItemAnimated = styled(Animated.View)`
   flex: 1;
   flex-direction: row;
`
const pinIco = `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M6.12954 7.66088L8.71988 10.2512L3.92259 17.0764L17.0766 3.92233L15.3729 2.21865C14.9281 1.77382 14.1879 1.84531 13.8365 2.36705L11.2876 6.15072C8.60046 5.63814 6.88667 6.50312 6.1665 6.99811C5.93893 7.15453 5.93428 7.46562 6.12954 7.66088ZM13.3384 14.8698L10.7481 12.2794L3.92296 17.0767L17.077 3.9227L18.7807 5.62638C19.2255 6.07121 19.154 6.81139 18.6323 7.16286L14.8486 9.71175C15.3612 12.3989 14.4962 14.1127 14.0012 14.8328C13.8448 15.0604 13.5337 15.065 13.3384 14.8698Z" fill="#A8A8A8"/>
</svg>`

interface Props {
   conversation: IConversation
   onSwipeableOpen: () => void
   isOpen: boolean
}

const ConversationListItem: React.FC<Props> = memo(
   ({ conversation, onSwipeableOpen, isOpen }) => {
      const {
         id,
         interlocutor: { name, img, description },
         isPinned,
         latestMessage: { text: lastMsgText, createdAt: date },
      } = conversation
      const [isModalVisible, setIsModalVisible] = useState<boolean>(false)
      const swipeableRef = useRef(null)
      const scaleAnim = useRef(new Animated.Value(1)).current
      const dispatch = useAppDispatch()
      const navigation = useNavigation<NavigationProp<RootStackParamList>>()
      const pinnedConversation = useAppSelector(getPinnedConversation)
      const isEdit = useAppSelector(getIsEdit)
      const { label } = stringAvatar(name)

      const handlePress = () => {
         dispatch(selectInterlocutor({ name, description, id }))
         navigation.navigate(SCREENS_NAME.CONVERSATION, { conversationId: id })
      }
      const openModal = () => {
         setIsModalVisible(true)
         dispatch(selectInterlocutor({ name, description, id }))
         swipeableRef.current.close()
      }
      const closeModal = () => {
         setIsModalVisible(false)
      }

      const handleDelete = async () => {
         try {
            await dispatch(removeConversation(id)).unwrap()
            closeModal()
         } catch (error) {
            console.error('Error removing conversation:', error)
         }
      }
      const handlePin = useCallback(() => {
         dispatch(pinConversation({ id, prevId: pinnedConversation?.id || '' }))
         dispatch(selectPinnedConversation(conversation))
         swipeableRef.current.close()
      }, [dispatch, id, pinnedConversation, conversation])

      const handleUnpin = useCallback(() => {
         if (isPinned) {
            dispatch(unpinConversation(id))
            dispatch(selectPinnedConversation(null))
         }
         swipeableRef.current.close()
      }, [isPinned, dispatch, id])

      useEffect(() => {
         if (!isOpen && swipeableRef.current) {
            swipeableRef.current.close()
         }
      }, [isOpen])

      useEffect(() => {
         Animated.spring(scaleAnim, {
            toValue: isEdit ? 0.96 : 1,
            useNativeDriver: true,
         }).start()
      }, [isEdit, scaleAnim])

      return (
         <ConversationListItemAnimated
            style={{
               transform: [{ scale: scaleAnim }],
            }}
         >
            <LeftActions id={id} />
            <ConversationListItemWrapper>
               <Swipeable
                  ref={swipeableRef}
                  renderRightActions={(progress, dragX) => (
                     <RightActions
                        progress={progress}
                        dragX={dragX}
                        onPressDelete={openModal}
                        onPressPin={handlePin}
                        onPressUnpin={handleUnpin}
                        isPinned={isPinned}
                     />
                  )}
                  onSwipeableOpen={onSwipeableOpen}
               >
                  <TouchableRipple onPress={handlePress}>
                     <ConversationListItemContainer>
                        <InterlocutorAvatar label={label} img={img} />
                        <ConversationListItemContent>
                           <LastMessageContainer>
                              <MessageTitleText>{name}</MessageTitleText>
                              <DateText>
                                 {date ? formattedDate(date) : ''}
                              </DateText>
                           </LastMessageContainer>
                           <LastMessageWrapper>
                              <LastMessageText
                                 numberOfLines={2}
                                 isPinned={isPinned}
                              >
                                 {lastMsgText}
                              </LastMessageText>
                              {isPinned && (
                                 <PinWrapper>
                                    <SvgXml xml={pinIco} />
                                 </PinWrapper>
                              )}
                           </LastMessageWrapper>
                        </ConversationListItemContent>
                     </ConversationListItemContainer>
                  </TouchableRipple>
               </Swipeable>
               <DeleteModal
                  onClose={closeModal}
                  onPress={handleDelete}
                  isVisible={isModalVisible}
                  name={name}
               />
            </ConversationListItemWrapper>
         </ConversationListItemAnimated>
      )
   },
   (prevProps, nextProps) =>
      prevProps.conversation === nextProps.conversation &&
      prevProps.isOpen === nextProps.isOpen
)

export default ConversationListItem
