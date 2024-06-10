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
   const imagesData = [
      [
         { source: img1, size: 100, name: 'Cristiano \nRonaldo' },
         { source: img2, size: 100, name: 'Dwight\nD. Eisenhower' },
         {
            source: img3,
            size: 120,
            name: 'Oprah \nWinfrey',
            style: { transform: [{ translateY: 10 }] },
         },
      ],
      [
         {
            source: img4,
            size: 90,
            style: { transform: [{ translateY: -25 }] },
            name: 'Stephen \nKing',
         },
         {
            source: img9,
            size: 140,
            glow: true,
            name: 'Choose \n your own \npreference',
         },
         {
            source: img5,
            size: 90,
            name: 'Marilyn \nMonroe',
         },
      ],
      [
         {
            source: img6,
            size: 120,
            style: { transform: [{ translateY: -30 }] },
            name: 'Frida \nKahlo',
         },
         {
            source: img7,
            size: 90,
            name: 'Quentin \nTarantino',
         },
         {
            source: img8,
            size: 100,
            name: 'Albert \nEinstein',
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
