import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesFieldset = createMultipleTypes(typesMd, [
  'Root',
  'Legend',
] as const)
