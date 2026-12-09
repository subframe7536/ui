import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesTree = createMultipleTypes(typesMd, [
  'Root',
  'Item',
  'ItemContent',
  'Group',
  'IndentGuide',
  'ItemTrigger',
  'ItemCheckbox',
  'ItemLabel',
  'ItemAction',
  'useItem',
] as const)
