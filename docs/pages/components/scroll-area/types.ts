import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesScrollArea = createMultipleTypes(typesMd, [
  'Root',
  'Viewport',
  'Scrollbar',
  'Content',
  'Thumb',
  'Corner',
] as const)
