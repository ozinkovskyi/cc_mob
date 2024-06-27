import React from 'react'
import {
   CircleImg,
   CircleImgText,
   CircleImgWrapper,
   GlowEffect,
   PreferenceContentStep1Container,
   Row,
} from './styled'
import img1 from '../../../../../assets/slider/1.png'
import img2 from '../../../../../assets/slider/2.png'
import img3 from '../../../../../assets/slider/3.png'
import img4 from '../../../../../assets/slider/4.png'
import img5 from '../../../../../assets/slider/5.png'
import img6 from '../../../../../assets/slider/6.png'
import img7 from '../../../../../assets/slider/7.png'
import img8 from '../../../../../assets/slider/8.png'
import img9 from '../../../../../assets/slider/9.png'
import { useTranslation } from 'react-i18next'

interface CircleImageProps {
   source: string
   size: number
   name?: string
   glow?: boolean
   style?: object
}

const CircleImage: React.FC<CircleImageProps> = ({
   source,
   size,
   name,
   glow,
   style,
}) => (
   <CircleImgWrapper style={style}>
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
const PreferenceContentStep1 = () => {
   const { t } = useTranslation()

   const imagesData = [
      [
         {
            source: img1,
            size: 100,
            name: t('screens.preference.step_1.names.cristiano_ronaldo'),
         },
         {
            source: img2,
            size: 100,
            name: t('screens.preference.step_1.names.dwight_d_eisenhower'),
         },
         {
            source: img3,
            size: 120,
            name: t('screens.preference.step_1.names.oprah_winfrey'),
            style: { transform: [{ translateY: 10 }] },
         },
      ],
      [
         {
            source: img4,
            size: 90,
            style: { transform: [{ translateY: -25 }] },
            name: t('screens.preference.step_1.names.stephen_king'),
         },
         {
            source: img9,
            size: 140,
            glow: true,
            name: t(
               'screens.preference.step_1.names.choose_your_own_preference'
            ),
         },
         {
            source: img5,
            size: 90,
            name: t('screens.preference.step_1.names.marilyn_monroe'),
         },
      ],
      [
         {
            source: img6,
            size: 120,
            style: { transform: [{ translateY: -30 }] },
            name: t('screens.preference.step_1.names.frida_kahlo'),
         },
         {
            source: img7,
            size: 90,
            name: t('screens.preference.step_1.names.quentin_tarantino'),
         },
         {
            source: img8,
            size: 100,
            name: t('screens.preference.step_1.names.albert_einstein'),
            style: { transform: [{ translateY: -20 }] },
         },
      ],
   ]

   return (
      <PreferenceContentStep1Container>
         {imagesData.map((row, rowIndex) => (
            <Row key={rowIndex}>
               {row.map((image, index) => (
                  <CircleImage
                     key={index}
                     source={image.source}
                     size={image.size}
                     name={image.name}
                     glow={image.glow}
                     style={image.style}
                  />
               ))}
            </Row>
         ))}
      </PreferenceContentStep1Container>
   )
}

export default PreferenceContentStep1
