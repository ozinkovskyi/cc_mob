import React, { useEffect, useRef, useState } from 'react'
import {
   AnimatedRow,
   CircleImg,
   CircleImgText,
   CircleImgWrapper,
   GlowEffect,
   GuidedTourContent1Container,
} from './styled'
import img9 from '../../../../assets/slider/9.png'
import { useTranslation } from 'react-i18next'
import PreferenceButton from '../../../../screens/Preference/PreferenceStep1/components/PreferenceContentStep1/components/PreferenceButton'
import { Animated, Dimensions, Easing } from 'react-native'
import { screenWidth } from '../../../Header/LikedHeader/styled'

interface CircleImageProps {
   source: string
   size: number
   name?: string
   glow?: boolean
   style?: object
   topOffset?: number
}

const CircleImage: React.FC<CircleImageProps> = ({
   source,
   size,
   name,
   glow,
   style,
   topOffset,
}) => (
   <CircleImgWrapper style={{ top: topOffset, ...style }}>
      {glow ? (
         <GlowEffect>
            <CircleImg source={source} size={size} />
         </GlowEffect>
      ) : (
         <CircleImg source={source} size={size} />
      )}
      {name && (
         <CircleImgText style={glow ? { fontSize: 16 } : {}}>
            {name}
         </CircleImgText>
      )}
   </CircleImgWrapper>
)
const GuidedTourContent1 = () => {
   const [parentHeight, setParentHeight] = useState(471)
   const topOffset = parentHeight / 2 - 70
   const { t } = useTranslation()
   const { height: screenHeight } = Dimensions.get('window')

   const preferences = [
      {
         rowIndex: 0,
         items: [
            { label: t('home.hero_labels.musicians') },
            { label: t('home.hero_labels.photographers') },
            { label: t('home.hero_labels.models') },
            { label: t('home.hero_labels.writers') },
            { label: t('home.hero_labels.actors') },
            { label: t('home.hero_labels.historicalFigures') },
            { label: t('home.hero_labels.musicians') },
            { label: t('home.hero_labels.photographers') },
            { label: t('home.hero_labels.models') },
            { label: t('home.hero_labels.writers') },
            { label: t('home.hero_labels.actors') },
            { label: t('home.hero_labels.historicalFigures') },
         ],
      },
      {
         rowIndex: 1,
         items: [
            { label: t('home.hero_labels.fashionDesigners') },
            { label: t('home.hero_labels.djs') },
            { label: t('home.hero_labels.scientists') },
            { label: t('home.hero_labels.journalists') },
            { label: t('home.hero_labels.politicians') },
            { label: t('home.hero_labels.youtubers') },
            { label: t('home.hero_labels.fashionDesigners') },
            { label: t('home.hero_labels.djs') },
            { label: t('home.hero_labels.scientists') },
            { label: t('home.hero_labels.journalists') },
            { label: t('home.hero_labels.politicians') },
            { label: t('home.hero_labels.youtubers') },
         ],
      },
      {
         rowIndex: 2,
         items: [
            { label: t('home.hero_labels.comedians') },
            { label: t('home.hero_labels.chefs') },
            { label: t('home.hero_labels.techInnovators') },
            { label: t('home.hero_labels.comedians') },
            { label: t('home.hero_labels.chefs') },
            { label: t('home.hero_labels.techInnovators') },
            { label: t('home.hero_labels.comedians') },
            { label: t('home.hero_labels.chefs') },
            { label: t('home.hero_labels.techInnovators') },
            { label: t('home.hero_labels.comedians') },
            { label: t('home.hero_labels.chefs') },
            { label: t('home.hero_labels.techInnovators') },
         ],
      },
      {
         rowIndex: 3,
         items: [
            { label: t('home.hero_labels.athletes') },
            { label: t('home.hero_labels.entrepreneurs') },
            { label: t('home.hero_labels.dancers') },
            { label: t('home.hero_labels.filmDirectors') },
            { label: t('home.hero_labels.artists') },
            { label: t('home.hero_labels.influencers') },
            { label: t('home.hero_labels.athletes') },
            { label: t('home.hero_labels.entrepreneurs') },
            { label: t('home.hero_labels.dancers') },
            { label: t('home.hero_labels.filmDirectors') },
            { label: t('home.hero_labels.artists') },
            { label: t('home.hero_labels.influencers') },
         ],
      },
      {
         rowIndex: 4,
         items: [
            { label: t('home.hero_labels.fictionalCharacters') },
            { label: t('home.hero_labels.anyOfYourIdols') },
            { label: t('home.hero_labels.bloggers') },
            { label: t('home.hero_labels.authors') },
            { label: t('home.hero_labels.fashionIcons') },
            { label: t('home.hero_labels.activists') },
            { label: t('home.hero_labels.fictionalCharacters') },
            { label: t('home.hero_labels.anyOfYourIdols') },
            { label: t('home.hero_labels.bloggers') },
            { label: t('home.hero_labels.authors') },
            { label: t('home.hero_labels.fashionIcons') },
            { label: t('home.hero_labels.activists') },
         ],
      },
      {
         rowIndex: 5,
         items: [
            { label: t('home.hero_labels.businessLeaders') },
            { label: t('home.hero_labels.professionalGamers') },
            { label: t('home.hero_labels.podcasters') },
            { label: t('home.hero_labels.visualArtists') },
            { label: t('home.hero_labels.socialMediaStars') },
            { label: t('home.hero_labels.radioPersonalities') },
            { label: t('home.hero_labels.businessLeaders') },
            { label: t('home.hero_labels.professionalGamers') },
            { label: t('home.hero_labels.podcasters') },
            { label: t('home.hero_labels.visualArtists') },
            { label: t('home.hero_labels.socialMediaStars') },
            { label: t('home.hero_labels.radioPersonalities') },
         ],
      },
      {
         rowIndex: 6,
         items: [
            { label: t('home.hero_labels.motivationalSpeakers') },
            { label: t('home.hero_labels.illustrators') },
            { label: t('home.hero_labels.graphicDesigners') },
            { label: t('home.hero_labels.vloggers') },
            { label: t('home.hero_labels.stagePerformers') },
            { label: t('home.hero_labels.cinematographers') },
            { label: t('home.hero_labels.motivationalSpeakers') },
            { label: t('home.hero_labels.illustrators') },
            { label: t('home.hero_labels.graphicDesigners') },
            { label: t('home.hero_labels.vloggers') },
            { label: t('home.hero_labels.stagePerformers') },
            { label: t('home.hero_labels.cinematographers') },
         ],
      },
      {
         rowIndex: 7,
         items: [
            { label: t('home.hero_labels.publicSpeakers') },
            { label: t('home.hero_labels.environmentalists') },
            { label: t('home.hero_labels.philanthropists') },
            { label: t('home.hero_labels.socialMediaStars') },
            { label: t('home.hero_labels.authors') },
            { label: t('home.hero_labels.athletes') },
            { label: t('home.hero_labels.publicSpeakers') },
            { label: t('home.hero_labels.environmentalists') },
            { label: t('home.hero_labels.philanthropists') },
            { label: t('home.hero_labels.socialMediaStars') },
            { label: t('home.hero_labels.authors') },
            { label: t('home.hero_labels.athletes') },
         ],
      },
   ]

   const rowAnimations = useRef(
      preferences.map(
         (_, index) => new Animated.Value(index % 2 === 0 ? 0 : -screenWidth)
      )
   ).current
   const itemWidth = 120 // Width of a single item (example)
   const rowWidth = itemWidth * preferences[0].items.length * 2 // Total width of a row including duplication
   const speed = 50 // Speed in pixels per second
   const duration = (rowWidth / speed) * 2000 // Animation duration based on speed

   useEffect(() => {
      rowAnimations.forEach((anim, index) => {
         const isOdd = index % 2 !== 0 // Check if the row is odd
         const direction = isOdd ? 1 : -1 // Odd rows move right, even rows move left

         const animateRow = () => {
            Animated.timing(anim, {
               toValue: direction * screenWidth, // Move the row
               duration: duration, // Duration depends on the calculated speed
               useNativeDriver: true,
               easing: Easing.linear, // Constant speed
            }).start(() => {
               // Reset position for infinite loop
               anim.setValue(direction * -screenWidth)
               animateRow()
            })
         }

         animateRow()
      })
   }, [rowAnimations, duration])

   const visiblePreferences =
      screenHeight <= 812 // Adjust this threshold based on the device
         ? preferences.slice(0, preferences.length - 1) // Exclude last row on small devices
         : preferences

   return (
      <GuidedTourContent1Container
         onLayout={event => {
            const { height } = event.nativeEvent.layout
            setParentHeight(height)
         }}
      >
         {visiblePreferences.map(({ rowIndex, items }, index) => {
            return (
               <AnimatedRow
                  key={rowIndex}
                  style={{ transform: [{ translateX: rowAnimations[index] }] }}
               >
                  {items.map(({ label }, i) => (
                     <PreferenceButton key={i} label={label} />
                  ))}
               </AnimatedRow>
            )
         })}
         <CircleImage
            source={img9}
            size={140}
            name={t('screens.preference.step_1.names.anyone_from_your_idols')}
            glow={true}
            topOffset={topOffset}
         />
      </GuidedTourContent1Container>
   )
}

export default GuidedTourContent1
