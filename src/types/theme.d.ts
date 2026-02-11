import 'styled-components'
import type { Theme } from '@/types'

export interface Theme {
  appBackground: string
  appColor: string
  appIcon: string
  appIcon2: string
  button: {
    gradient: [string, string, string]
    textcolor: string
  }
  card: {
    alert: string
    background: string
    border: string
    success: string
    warning: string
  }
}

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends Theme {}
}
