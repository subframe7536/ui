import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesToolbar = createMultipleTypes(typesMd, [
  'Separator',
  'Root',
  'Group',
  'Button',
  'Link',
  'Input',
] as const)
