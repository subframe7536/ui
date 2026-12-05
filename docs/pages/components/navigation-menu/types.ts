import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesNavigationMenu = createMultipleTypes(typesMd, [
  'Root',
  'List',
  'Item',
  'Content',
  'Trigger',
  'Portal',
  'Positioner',
  'Viewport',
  'Backdrop',
  'Popup',
  'Arrow',
  'Link',
  'Icon',
] as const)
