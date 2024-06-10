import React from 'react'
import PreferenceContentStep1 from './components/PreferenceContentStep1/PreferenceContentStep1'
import { PreferenceStep1Container } from './styled'
import PreferenceStep1Text from './components/PreferenceStep1Text/PreferenceStep1Text'
import PreferenceStep1Footer from './components/PreferenceStep1Footer/PreferenceStep1Footer'

const PreferenceStep1 = () => {
   return (
      <PreferenceStep1Container>
         <PreferenceContentStep1 />
         <PreferenceStep1Text />
         <PreferenceStep1Footer />
      </PreferenceStep1Container>
   )
}

export default PreferenceStep1
