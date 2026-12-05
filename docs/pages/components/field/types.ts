import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesField = createMultipleTypes(typesMd, [
  'Control',
  'Description',
  'Error',
  'Item',
  'Label',
  'Root',
  'Validity',
] as const)
