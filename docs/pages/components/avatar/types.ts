import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesAvatar = createMultipleTypes(typesMd, [
  'Fallback',
  'Image',
  'Root',
] as const)
