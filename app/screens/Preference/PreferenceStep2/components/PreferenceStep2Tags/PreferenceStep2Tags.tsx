import React from 'react'
import {
   PreferenceStep2TagsContainer,
   PreferenceStep2TagsHintText,
} from './styled'
import Tag from '../Tag/Tag'

const PreferenceStep2Tags = ({ selectedLabels, handleTagPress }) => {
   const labels = [
      'Sports',
      'Film & Television',
      'Science',
      'Music',
      'Art',
      'Politics',
      'Theatre',
      'Health & Medicine',
      'History & Culture',
      'Journalism',
      'Law & Justice',
      'Media',
      'Exploration & Adventure',
      'Technology',
      'Business',
      'Education',
      'Philosophy',
      'Comedy',
      'Design',
      'Culinary Arts',
      'Literature',
      'Military',
      'Fashion',
      'Gaming',
      'Finance',
   ]

   return (
      <PreferenceStep2TagsContainer>
         {labels.map(label => (
            <Tag
               key={label}
               label={label}
               isSelected={selectedLabels.includes(label)}
               onPress={() => handleTagPress(label)}
            />
         ))}
         <PreferenceStep2TagsHintText>
            Please select up to 5 topics that interest you most.
         </PreferenceStep2TagsHintText>
      </PreferenceStep2TagsContainer>
   )
}

export default PreferenceStep2Tags
