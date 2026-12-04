import solid from '@solidjs/vite-plugin'
import { defineConfig } from 'tsdown'
import type { ExportsOptions } from 'tsdown'

const entry = {
  index: './src/index.ts',
  accordion: './src/accordion/index.ts',
  'alert-dialog': './src/alert-dialog/index.ts',
  avatar: './src/avatar/index.ts',
  button: './src/button/index.ts',
  checkbox: './src/checkbox/index.ts',
  'checkbox-group': './src/checkbox-group/index.ts',
  collapsible: './src/collapsible/index.ts',
  'csp-provider': './src/csp-provider/index.ts',
  dialog: './src/dialog/index.ts',
  drawer: './src/drawer/index.ts',
  'direction-provider': './src/direction-provider/index.ts',
  field: './src/field/index.ts',
  fieldset: './src/fieldset/index.ts',
  form: './src/form/index.ts',
  input: './src/input/index.ts',
  meter: './src/meter/index.ts',
  popover: './src/popover/index.ts',
  'preview-card': './src/preview-card/index.ts',
  progress: './src/progress/index.ts',
  radio: './src/radio/index.ts',
  'radio-group': './src/radio-group/index.ts',
  'scroll-area': './src/scroll-area/index.ts',
  select: './src/select/index.ts',
  separator: './src/separator/index.ts',
  switch: './src/switch/index.ts',
  tabs: './src/tabs/index.ts',
  toast: './src/toast/index.ts',
  toggle: './src/toggle/index.ts',
  'toggle-group': './src/toggle-group/index.ts',
  toolbar: './src/toolbar/index.ts',
  tooltip: './src/tooltip/index.ts',
  types: './src/types/index.ts',
}

const packageExports: ExportsOptions = {
  customExports(exports, { chunks }) {
    const jsxEntries = new Set<string>()
    for (const group of Object.values(chunks)) {
      for (const chunk of group) {
        if (chunk.type !== 'chunk' || !chunk.isEntry || !chunk.fileName.endsWith('.jsx')) {
          continue
        }
        jsxEntries.add(chunk.fileName.replaceAll('\\', '/').replace(/\.jsx$/, ''))
      }
    }

    for (const [key, value] of Object.entries(exports)) {
      if (typeof value !== 'string') {
        continue
      }
      const slashIndex = value.lastIndexOf('/')
      const fileName = value.slice(slashIndex + 1)
      if (!fileName.endsWith('.mjs') && !fileName.endsWith('.jsx')) {
        continue
      }
      const dir = value.slice(0, slashIndex + 1)
      const name = fileName.replace(/\.(?:mjs|jsx)$/, '')
      exports[key] = {
        types: `${dir}${name}.d.mts`,
        ...(jsxEntries.has(name) ? { solid: `${dir}${name}.jsx` } : {}),
        default: `${dir}${name}.mjs`,
      }
    }

    return exports
  },
}

export default defineConfig([
  {
    entry,
    plugins: [solid()],
    unbundle: true,
    clean: true,
    dts: {
      generator: 'tsrs',
    },
    exports: packageExports,
  },
  {
    entry: {
      index: './src/index.ts',
      accordion: './src/accordion/index.ts',
      'alert-dialog': './src/alert-dialog/index.ts',
      avatar: './src/avatar/index.ts',
      button: './src/button/index.ts',
      checkbox: './src/checkbox/index.ts',
      'checkbox-group': './src/checkbox-group/index.ts',
      collapsible: './src/collapsible/index.ts',
      'csp-provider': './src/csp-provider/index.ts',
      dialog: './src/dialog/index.ts',
      drawer: './src/drawer/index.ts',
      'direction-provider': './src/direction-provider/index.ts',
      field: './src/field/index.ts',
      fieldset: './src/fieldset/index.ts',
      form: './src/form/index.ts',
      input: './src/input/index.ts',
      meter: './src/meter/index.ts',
      popover: './src/popover/index.ts',
      'preview-card': './src/preview-card/index.ts',
      progress: './src/progress/index.ts',
      radio: './src/radio/index.ts',
      'radio-group': './src/radio-group/index.ts',
      'scroll-area': './src/scroll-area/index.ts',
      select: './src/select/index.ts',
      separator: './src/separator/index.ts',
      switch: './src/switch/index.ts',
      tabs: './src/tabs/index.ts',
      toast: './src/toast/index.ts',
      toggle: './src/toggle/index.ts',
      'toggle-group': './src/toggle-group/index.ts',
      toolbar: './src/toolbar/index.ts',
      tooltip: './src/tooltip/index.ts',
    },
    unbundle: true,
    clean: false,
    platform: 'neutral',
    outExtensions: () => ({ js: '.jsx' }),
    dts: false,
    exports: packageExports,
  },
])
