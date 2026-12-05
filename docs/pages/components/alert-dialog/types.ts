import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesAlertDialog = createMultipleTypes(typesMd, [
  'Root',
  'Backdrop',
  'Close',
  'Description',
  'Popup',
  'Portal',
  'Title',
  'Trigger',
  'Viewport',
  'Handle',
  'createHandle',
] as const)
