import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesPopover = createMultipleTypes(typesMd, [
  'Root',
  'Trigger',
  'Portal',
  'Positioner',
  'Popup',
  'Arrow',
  'Backdrop',
  'Title',
  'Description',
  'Close',
  'Viewport',
  'createHandle',
  'Handle',
] as const)
