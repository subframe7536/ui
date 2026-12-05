import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesDialog = createMultipleTypes(typesMd, [
  'Backdrop',
  'Close',
  'Description',
  'Popup',
  'Portal',
  'Root',
  'Title',
  'Trigger',
  'Viewport',
  'createHandle',
  'Handle',
] as const)
