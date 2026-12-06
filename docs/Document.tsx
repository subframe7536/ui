import type { JSX } from '@solidjs/web'
import { HydrationScript } from '@solidjs/web'

import { withBase } from './src/base'

const THEME_INIT = `(function(){try{var s=localStorage.getItem('subf-ui-theme');var t=s==='dark'||s==='light'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t;if(/mac|iphone|ipad|ipod/i.test(navigator.platform||navigator.userAgent||'')){document.documentElement.dataset.platform='mac'}}catch(e){}})()`

export default function Document(props: { children?: JSX.Element }): JSX.Element {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href={withBase('/favicon.svg')} type="image/svg+xml" />
        <script>{THEME_INIT}</script>
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
