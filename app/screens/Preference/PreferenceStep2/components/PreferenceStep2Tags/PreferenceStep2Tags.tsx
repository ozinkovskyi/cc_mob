import React from 'react'
import {
   PreferenceStep2TagsContainer,
   PreferenceStep2TagsHintText,
} from './styled'
import Tag from '../Tag/Tag'
import { useTranslation } from 'react-i18next'

const PreferenceStep2Tags = ({ selectedTags, handleTagPress }) => {
   const { t } = useTranslation()

   const tags = [
      { label: t('screens.preference.step_2.tag_labels.sports'), id: 'Sports' },
      {
         label: t('screens.preference.step_2.tag_labels.film_television'),
         id: 'Film & Television',
      },
      {
         label: t('screens.preference.step_2.tag_labels.science'),
         id: 'Science',
      },
      { label: t('screens.preference.step_2.tag_labels.music'), id: 'Music' },
      { label: t('screens.preference.step_2.tag_labels.art'), id: 'Art' },
      {
         label: t('screens.preference.step_2.tag_labels.politics'),
         id: 'Politics',
      },
      {
         label: t('screens.preference.step_2.tag_labels.theatre'),
         id: 'Theatre',
      },
      {
         label: t('screens.preference.step_2.tag_labels.health_medicine'),
         id: 'Health & Medicine',
      },
      {
         label: t('screens.preference.step_2.tag_labels.history_culture'),
         id: 'History & Culture',
      },
      {
         label: t('screens.preference.step_2.tag_labels.journalism'),
         id: 'Journalism',
      },
      {
         label: t('screens.preference.step_2.tag_labels.law_justice'),
         id: 'Law & Justice',
      },
      { label: t('screens.preference.step_2.tag_labels.media'), id: 'Media' },
      {
         label: t('screens.preference.step_2.tag_labels.exploration_adventure'),
         id: 'Exploration & Adventure',
      },
      {
         label: t('screens.preference.step_2.tag_labels.technology'),
         id: 'Technology',
      },
      {
         label: t('screens.preference.step_2.tag_labels.business'),
         id: 'Business',
      },
      {
         label: t('screens.preference.step_2.tag_labels.education'),
         id: 'Education',
      },
      {
         label: t('screens.preference.step_2.tag_labels.philosophy'),
         id: 'Philosophy',
      },
      { label: t('screens.preference.step_2.tag_labels.comedy'), id: 'Comedy' },
      { label: t('screens.preference.step_2.tag_labels.design'), id: 'Design' },
      {
         label: t('screens.preference.step_2.tag_labels.culinary_arts'),
         id: 'Culinary Arts',
      },
      {
         label: t('screens.preference.step_2.tag_labels.literature'),
         id: 'Literature',
      },
      {
         label: t('screens.preference.step_2.tag_labels.military'),
         id: 'Military',
      },
      {
         label: t('screens.preference.step_2.tag_labels.fashion'),
         id: 'Fashion',
      },
      { label: t('screens.preference.step_2.tag_labels.gaming'), id: 'Gaming' },
      {
         label: t('screens.preference.step_2.tag_labels.finance'),
         id: 'Finance',
      },
   ]

   return (
      <PreferenceStep2TagsContainer>
         {tags.map(({ label, id }) => (
            <Tag
               key={id}
               label={label}
               isSelected={selectedTags.includes(id)}
               onPress={() => handleTagPress(id)}
            />
         ))}
         <PreferenceStep2TagsHintText>
            {t('screens.preference.step_2.hint')}
         </PreferenceStep2TagsHintText>
      </PreferenceStep2TagsContainer>
   )
}

export default PreferenceStep2Tags
