import React from 'react'
import rowImg from '../../../../../assets/img/empty_dialog_row.png'
import {
   ConversationEmptyStateContainer,
   EmptyStateSubtitle,
   EmptyStateTitle,
   ImageContainer,
} from './styled'
import { useTranslation } from 'react-i18next'
import { plusIco } from '../../../../Svg/SvgIcons'
import { SvgXml } from 'react-native-svg'

const ConversationEmptyState = () => {
   const { t } = useTranslation()

   return (
      <ConversationEmptyStateContainer>
         <ImageContainer source={rowImg} resizeMode="contain"></ImageContainer>

         <EmptyStateTitle>{t('screens.chats.empty.title')}</EmptyStateTitle>
         <EmptyStateSubtitle>
            {t('screens.chats.empty.subtitle_1')}
            {'  '}
            <SvgXml xml={plusIco} />
            {'  '}
            {t('screens.chats.empty.subtitle_2')}
         </EmptyStateSubtitle>
      </ConversationEmptyStateContainer>
   )
}

export default ConversationEmptyState
