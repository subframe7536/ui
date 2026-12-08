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
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="@subf/ui" />
        <meta property="og:image" content="https://ui.subf.dev/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="@subf/ui — Unstyled UI components for SolidJS 2.0" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://ui.subf.dev/og-image.png" />
        <script>{THEME_INIT}</script>
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
