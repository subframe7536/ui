import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesRating = createMultipleTypes(typesMd, [
  'Root',
  'Label',
  'Control',
  'Item',
  'ItemIndicator',
  'Value',
] as const)
