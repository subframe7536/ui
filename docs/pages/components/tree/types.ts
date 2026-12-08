import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesTree = createMultipleTypes(typesMd, [
  'Root',
  'Item',
  'ItemTrigger',
  'ItemCheckbox',
  'ItemLabel',
  'ItemAction',
  'useItem',
] as const)
