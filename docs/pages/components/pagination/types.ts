import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesPagination = createMultipleTypes(typesMd, [
  'Root',
  'List',
  'Items',
  'Item',
  'Ellipsis',
  'Previous',
  'Next',
] as const)
