import { makeInstaller } from '@vibe-ui/utils'
import '@vibe-ui/theme/index.css'
import components from './components'
const installer = makeInstaller(components)
export * from '@vibe-ui/components'
export default installer
