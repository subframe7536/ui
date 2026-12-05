import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesToast = createMultipleTypes(typesMd, [
  'Provider',
  'Viewport',
  'Root',
  'Content',
  'Description',
  'Title',
  'Close',
  'Action',
  'Portal',
  'Positioner',
  'Arrow',
  'useToastManager',
  'createToastManager',
] as const)
