import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesPreviewCard = createMultipleTypes(typesMd, [
  'Root',
  'Portal',
  'Trigger',
  'Positioner',
  'Popup',
  'Arrow',
  'Backdrop',
  'Viewport',
  'createHandle',
  'Handle',
] as const)
