import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesBreadcrumbs = createMultipleTypes(typesMd, [
  'Root',
  'List',
  'Item',
  'Link',
  'Separator',
  'Ellipsis',
] as const)
