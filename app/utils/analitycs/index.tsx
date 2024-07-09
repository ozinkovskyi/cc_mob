import { Mixpanel } from 'mixpanel-react-native'

const MIXPANEL_TOKEN = '0ec13f9bd9f0d6562fa6a0257180d850'

let mixpanel = null

if (MIXPANEL_TOKEN) {
   mixpanel = new Mixpanel(MIXPANEL_TOKEN, false, false)
   mixpanel.init()
} else {
   console.error('Mixpanel token is undefined')
}

export default mixpanel
