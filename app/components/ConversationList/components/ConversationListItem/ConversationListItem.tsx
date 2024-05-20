import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { TouchableRipple } from 'react-native-paper'
import { Animated } from 'react-native'
import { Swipeable } from 'react-native-gesture-handler'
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
import { pinIco } from '../../../Svg/SvgIcons'
import {
   ConversationListItemAnimated,
   ConversationListItemContainer,
   ConversationListItemContent,
   ConversationListItemWrapper,
   DateText,
   LastMessageContainer,
   LastMessageText,
   LastMessageWrapper,
   MessageTitleText,
   PinWrapper,
} from './styled'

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
