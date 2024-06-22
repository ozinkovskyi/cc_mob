import React from 'react'
import { LikedEmptyContainer, LikedEmptyText, LikedEmptyTitle } from './styled'
import { useTranslation } from 'react-i18next'

const LikedEmpty = () => {
   const { t } = useTranslation()

   return (
      <LikedEmptyContainer>
         <LikedEmptyTitle>{t('screens.liked.empty.title')}</LikedEmptyTitle>
         <LikedEmptyText>{t('screens.liked.empty.subtitle')}</LikedEmptyText>
      </LikedEmptyContainer>
   )
}

export default LikedEmpty
