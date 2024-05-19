import React from 'react'
import MessageContextMenuItem from '../MessageContextItem/MessageContextItem'
import { BlurView } from 'expo-blur'
import styled from 'styled-components/native'
import { Dimensions, TouchableWithoutFeedback, View } from 'react-native'
import theme from '../../../../../../../theme'
import MessageContent from '../../../MessageContent/MessageContent'
import * as Clipboard from 'expo-clipboard'
import Toast from 'react-native-toast-message'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { toggleMessageModal } from '../../../../../../store/slices/modalSlice.ts'
import { getSelectedMessage } from '../../../../../../store/slices/messageSlice'
import {
   addLikedMessage,
   fetchLikedMessages,
} from '../../../../../../store/slices/likedSlice'
import { getSelectedInterlocutorName } from '../../../../../../store/slices/conversationSlice'
import { CONTEXT_MENU_LABELS } from '../../../../../../../constants'

const windowWidth = Dimensions.get('window').width

const ActiveMessageWrapper = styled(View)`
   width: ${windowWidth}px;
`

const MessageContextMenuContainer = styled(BlurView)`
   position: relative;
   border-radius: 16px;
   width: 250px;
   top: 30%;
   left: 30%;
   overflow: hidden;
`
const BlurWrapper = styled(BlurView)`
   position: absolute;
   width: 100%;
   height: 100%;
`

const Line = styled(View)`
   width: 250px;
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.placeholder};
`

const removeIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M16.6387 18.6895C17.0448 18.6895 17.3623 18.5316 17.7536 18.1556L23.6013 12.5692C23.8892 12.291 24 11.9676 24 11.6895C24 11.4037 23.8892 11.0879 23.6013 10.8098L17.7536 5.26088C17.3253 4.85487 17.0448 4.68945 16.6534 4.68945C16.0628 4.68945 15.6419 5.15562 15.6419 5.74208V8.41878H15.4573C10.3627 8.41878 8 11.7496 8 17.2083C8 18.1631 8.39871 18.6594 8.91555 18.6594C9.30688 18.6594 9.66867 18.5316 9.95662 17.9827C11.1158 15.7872 12.7623 14.9827 15.4573 14.9827H15.6419V17.6744C15.6419 18.2609 16.0628 18.6895 16.6387 18.6895ZM17.1112 16.7496C17.0448 16.7496 17.0005 16.7045 17.0005 16.6293V13.8549C17.0005 13.6819 16.9266 13.6067 16.7568 13.6067H15.8117C12.4301 13.6067 10.2741 14.697 9.38809 16.5767C9.36594 16.6218 9.34379 16.6443 9.31426 16.6443C9.28473 16.6443 9.26258 16.6218 9.26258 16.5692C9.38071 12.9827 11.0568 9.7872 15.8117 9.7872H16.7568C16.9266 9.7872 17.0005 9.71201 17.0005 9.53908V6.69697C17.0005 6.6293 17.0448 6.58419 17.1112 6.58419C17.1555 6.58419 17.1998 6.60675 17.2367 6.64434L22.2796 11.5466C22.3313 11.6067 22.3535 11.6443 22.3535 11.6895C22.3535 11.7346 22.3387 11.7722 22.2796 11.8323L17.2293 16.6895C17.1924 16.727 17.1481 16.7496 17.1112 16.7496Z" fill="#DF2B26"/>
</svg>`

const followIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M16.6387 18.6895C17.0448 18.6895 17.3623 18.5316 17.7536 18.1556L23.6013 12.5692C23.8892 12.291 24 11.9676 24 11.6895C24 11.4037 23.8892 11.0879 23.6013 10.8098L17.7536 5.26088C17.3253 4.85487 17.0448 4.68945 16.6534 4.68945C16.0628 4.68945 15.6419 5.15562 15.6419 5.74208V8.41878H15.4573C10.3627 8.41878 8 11.7496 8 17.2083C8 18.1631 8.39871 18.6594 8.91555 18.6594C9.30688 18.6594 9.66867 18.5316 9.95662 17.9827C11.1158 15.7872 12.7623 14.9827 15.4573 14.9827H15.6419V17.6744C15.6419 18.2609 16.0628 18.6895 16.6387 18.6895ZM17.1112 16.7496C17.0448 16.7496 17.0005 16.7045 17.0005 16.6293V13.8549C17.0005 13.6819 16.9266 13.6067 16.7568 13.6067H15.8117C12.4301 13.6067 10.2741 14.697 9.38809 16.5767C9.36594 16.6218 9.34379 16.6443 9.31426 16.6443C9.28473 16.6443 9.26258 16.6218 9.26258 16.5692C9.38071 12.9827 11.0568 9.7872 15.8117 9.7872H16.7568C16.9266 9.7872 17.0005 9.71201 17.0005 9.53908V6.69697C17.0005 6.6293 17.0448 6.58419 17.1112 6.58419C17.1555 6.58419 17.1998 6.60675 17.2367 6.64434L22.2796 11.5466C22.3313 11.6067 22.3535 11.6443 22.3535 11.6895C22.3535 11.7346 22.3387 11.7722 22.2796 11.8323L17.2293 16.6895C17.1924 16.727 17.1481 16.7496 17.1112 16.7496Z" fill="white"/>
</svg>`

const copyIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M8 18.8072C8 20.442 8.84375 21.2857 10.4559 21.2857H17.5073C19.1194 21.2857 19.9632 20.4344 19.9632 18.8072V17.4135H21.2439C22.856 17.4135 23.6998 16.5622 23.6998 14.935V8.976C23.6998 7.98158 23.4888 7.34877 22.8937 6.73856L19.142 2.91155C18.5695 2.33147 17.8915 2.10547 17.0251 2.10547H14.1925C12.5804 2.10547 11.7366 2.95675 11.7366 4.59152V5.97768H10.4559C8.84375 5.97768 8 6.8365 8 8.46373V18.8072ZM19.2023 10.882L15.1191 6.73856C14.5466 6.15848 14.0569 6.00028 13.2358 5.98521V4.68192C13.2358 3.99637 13.5974 3.61217 14.3206 3.61217H17.4621V7.19057C17.4621 8.12472 17.9593 8.6144 18.8859 8.6144H22.1931V14.8371C22.1931 15.5301 21.8315 15.9143 21.1083 15.9143H19.9632V13.0215C19.9632 12.0045 19.8351 11.5299 19.2023 10.882ZM18.7051 7.00223V4.22238L21.8013 7.37137H19.0742C18.8105 7.37137 18.7051 7.2659 18.7051 7.00223ZM9.49916 18.7093V8.56166C9.49916 7.86858 9.86077 7.48437 10.5915 7.48437H12.8892V11.5826C12.8892 12.6749 13.4241 13.2023 14.5089 13.2023H18.464V18.7093C18.464 19.4023 18.1024 19.7866 17.3717 19.7866H10.584C9.86077 19.7866 9.49916 19.4023 9.49916 18.7093ZM14.6521 11.8839C14.3432 11.8839 14.2076 11.7559 14.2076 11.4395V7.77065L18.2606 11.8839H14.6521Z" fill="white"/>
</svg>`

const deleteIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M12.9852 19.5162H19.9085C21.0686 19.5162 21.8145 18.8156 21.8747 17.6554L22.3795 6.8072H23.2081C23.5924 6.8072 23.8862 6.50586 23.8862 6.12919C23.8862 5.75251 23.5848 5.46624 23.2081 5.46624H19.8633V4.33622C19.8633 3.17606 19.125 2.49805 17.8669 2.49805H15.0042C13.7461 2.49805 13.0078 3.17606 13.0078 4.33622V5.46624H9.67801C9.30134 5.46624 9 5.76004 9 6.12919C9 6.51339 9.30134 6.8072 9.67801 6.8072H10.5067L11.0114 17.6554C11.0717 18.8231 11.81 19.5162 12.9852 19.5162ZM14.4166 4.40402C14.4166 4.01981 14.6878 3.77121 15.1021 3.77121H17.769C18.1833 3.77121 18.4545 4.01981 18.4545 4.40402V5.46624H14.4166V4.40402ZM13.1359 18.1677C12.7215 18.1677 12.4202 17.8588 12.3976 17.4143L11.8929 6.8072H20.9707L20.481 17.4143C20.466 17.8664 20.1722 18.1677 19.7427 18.1677H13.1359ZM14.2207 16.9548C14.5446 16.9548 14.748 16.7514 14.7405 16.4501L14.5145 8.57003C14.507 8.26869 14.296 8.07282 13.9872 8.07282C13.6708 8.07282 13.4674 8.27623 13.4749 8.57757L13.7009 16.4576C13.7084 16.7589 13.9194 16.9548 14.2207 16.9548ZM16.4431 16.9548C16.7595 16.9548 16.978 16.7589 16.978 16.4576V8.57757C16.978 8.27623 16.7595 8.07282 16.4431 8.07282C16.1267 8.07282 15.9157 8.27623 15.9157 8.57757V16.4576C15.9157 16.7589 16.1267 16.9548 16.4431 16.9548ZM18.6655 16.9623C18.9668 16.9623 19.1777 16.7589 19.1853 16.4576L19.4113 8.57757C19.4188 8.27623 19.2154 8.08036 18.899 8.08036C18.5901 8.08036 18.3792 8.27623 18.3717 8.57757L18.1456 16.4576C18.1381 16.7514 18.3415 16.9623 18.6655 16.9623Z" fill="#DF2B26"/>
</svg>`

const MessageContextWrapper = styled(TouchableWithoutFeedback)`
   z-index: -1;
`

const MessageContext = ({ onClose, style, messageProps }) => {
   const { isLiked, messageRef, messageStyle, ...props } = messageProps
   const {
      conversation_id,
      text,
      createdAt: messageCreatedAt,
      id: message_id,
   } = useAppSelector(getSelectedMessage) || {}
   const interlocutor_name = useAppSelector(getSelectedInterlocutorName)
   const dispatch = useAppDispatch()

   const handleCopy = () => {
      Clipboard.setStringAsync(props.text).then(() => {
         Toast.show({
            type: 'success',
            text1: 'Copied',
            position: 'bottom',
            visibilityTime: 1500,
         })
         onClose()
      })
   }

   const removeLike = () => {
      onClose()
      dispatch(toggleMessageModal(true))
   }

   const handleLike = () => {
      onClose()
      dispatch(
         addLikedMessage({
            conversation_id,
            message_id,
            interlocutor_name,
            text,
            messageCreatedAt,
         })
      ).then(() => dispatch(fetchLikedMessages()))
      Toast.show({
         type: 'success',
         text1: 'Forwarded to Liked',
         position: 'bottom',
         visibilityTime: 1000,
      })
   }

   const menuItems = [
      {
         label: CONTEXT_MENU_LABELS.LIKE,
         icon: followIco,
         onPress: handleLike,
      },
      { label: CONTEXT_MENU_LABELS.COPY, icon: copyIco, onPress: handleCopy },
      {
         label: CONTEXT_MENU_LABELS.DELETE,
         icon: deleteIco,
         onPress: () => {
            onClose()
            dispatch(toggleMessageModal(true))
         },
      },
   ]

   return (
      <MessageContextWrapper onPress={onClose}>
         <BlurWrapper
            blurType="light"
            blurAmount={10}
            reducedTransparencyFallbackColor="white"
         >
            <MessageContextMenuContainer
               intensity={120}
               blurAmount={10}
               blurType="light"
               style={style}
            >
               {menuItems.map(({ label, icon, onPress }, index) => {
                  if (messageProps.role === 'user' && label === 'To liked') {
                     return null
                  }

                  return (
                     <React.Fragment key={index}>
                        <MessageContextMenuItem
                           label={label}
                           icon={icon}
                           onPress={onPress}
                        />
                        {index < menuItems.length - 1 && <Line />}
                     </React.Fragment>
                  )
               })}
            </MessageContextMenuContainer>
            <ActiveMessageWrapper style={messageStyle}>
               <MessageContent {...props} isModal={true} />
            </ActiveMessageWrapper>
         </BlurWrapper>
      </MessageContextWrapper>
   )
}

export default MessageContext
