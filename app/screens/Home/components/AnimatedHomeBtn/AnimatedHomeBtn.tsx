import { Animated } from 'react-native'
import { useEffect, useRef, useState } from 'react'
import {
   AnimatedHomeBtnContainer,
   AnimatedHomeBtnText,
   GlowEffect,
} from './styled'
import { useTranslation } from 'react-i18next'

const AnimatedHomeBtn = () => {
   const [currIndex, setCurrIndex] = useState(0)
   const fadeAnim = useRef(new Animated.Value(0)).current // Opacity animation
   const scaleAnim = useRef(new Animated.Value(1)).current
   const widthAnim = useRef(new Animated.Value(0)).current
   const { t } = useTranslation()

   const HERO_LABELS: string[] = [
      t('home.hero_labels.influencers'),
      t('home.hero_labels.artists'),
      t('home.hero_labels.actors'),
      t('home.hero_labels.musicians'),
      t('home.hero_labels.youtubers'),
      t('home.hero_labels.bloggers'),
      t('home.hero_labels.entrepreneurs'),
      t('home.hero_labels.athletes'),
      t('home.hero_labels.authors'),
      t('home.hero_labels.fashionIcons'),
      t('home.hero_labels.models'),
      t('home.hero_labels.chefs'),
      t('home.hero_labels.politicians'),
      t('home.hero_labels.activists'),
      t('home.hero_labels.scientists'),
      t('home.hero_labels.techInnovators'),
      t('home.hero_labels.businessLeaders'),
      t('home.hero_labels.professionalGamers'),
      t('home.hero_labels.podcasters'),
      t('home.hero_labels.dancers'),
      t('home.hero_labels.photographers'),
      t('home.hero_labels.filmDirectors'),
      t('home.hero_labels.visualArtists'),
      t('home.hero_labels.comedians'),
      t('home.hero_labels.socialMediaStars'),
      t('home.hero_labels.journalists'),
      t('home.hero_labels.radioPersonalities'),
      t('home.hero_labels.motivationalSpeakers'),
      t('home.hero_labels.illustrators'),
      t('home.hero_labels.graphicDesigners'),
      t('home.hero_labels.djs'),
      t('home.hero_labels.vloggers'),
      t('home.hero_labels.stagePerformers'),
      t('home.hero_labels.writers'),
      t('home.hero_labels.cinematographers'),
      t('home.hero_labels.fashionDesigners'),
      t('home.hero_labels.makeupArtists'),
      t('home.hero_labels.publicSpeakers'),
      t('home.hero_labels.environmentalists'),
      t('home.hero_labels.historicalFigures'),
      t('home.hero_labels.fictionalCharacters'),
      t('home.hero_labels.philanthropists'),
      t('home.hero_labels.anyOfYourIdols'),
   ]

   const updateContainerWidth = () => {
      const estimatedWidth = HERO_LABELS[currIndex].length * 10 + 47.5
      Animated.timing(widthAnim, {
         toValue: estimatedWidth,
         duration: 300,
         useNativeDriver: false,
      }).start()
   }

   useEffect(() => {
      updateContainerWidth()
      // eslint-disable-next-line
   }, [])

   useEffect(() => {
      // Start the animation for the current index
      Animated.timing(fadeAnim, {
         toValue: 1,
         duration: 1700,
         useNativeDriver: true,
      }).start()

      const interval = setInterval(() => {
         // Animate the text opacity to 0 before updating the index
         Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
         }).start(() => {
            // Update the index to the next label and start the animation again
            setCurrIndex(prevIndex => (prevIndex + 1) % HERO_LABELS.length)
            fadeAnim.setValue(0) // Reset the opacity to 0
            Animated.timing(fadeAnim, {
               toValue: 1,
               duration: 100,
               useNativeDriver: true,
            }).start()
         })
      }, 2500) // Change the label every 5 seconds
      updateContainerWidth()
      return () => clearInterval(interval)
      // eslint-disable-next-line
   }, [currIndex, fadeAnim, scaleAnim])

   return (
      <AnimatedHomeBtnContainer>
         <GlowEffect style={{ width: widthAnim }}>
            <AnimatedHomeBtnText
               style={{
                  transform: [{ scale: scaleAnim }],
                  opacity: fadeAnim, // Bind the animated opacity to the text
                  // Additional styling for animation can be added here
               }}
            >
               {HERO_LABELS[currIndex]}
            </AnimatedHomeBtnText>
         </GlowEffect>
      </AnimatedHomeBtnContainer>
   )
}

export default AnimatedHomeBtn
