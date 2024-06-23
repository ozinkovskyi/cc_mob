import React from 'react'
import {
   LanguageContentWrapper,
   LanguageListItemContainer,
   LanguageListItemNativeText,
   LanguageListItemText,
} from './styled'
import { SvgXml } from 'react-native-svg'
import { checkIco } from '../../Svg/SvgIcons'
import { useTranslation } from 'react-i18next'

const LanguageListItem = ({ code, label, onPress, native, isLast }) => {
   const { i18n } = useTranslation()
   const isCurrentLanguage = i18n.language === code

   return (
      <LanguageListItemContainer onPress={onPress} isLast={isLast}>
         <LanguageContentWrapper>
            <LanguageListItemText>{label}</LanguageListItemText>
            <LanguageListItemNativeText>{native}</LanguageListItemNativeText>
         </LanguageContentWrapper>
         {isCurrentLanguage && <SvgXml xml={checkIco} />}
      </LanguageListItemContainer>
   )
}

export default LanguageListItem