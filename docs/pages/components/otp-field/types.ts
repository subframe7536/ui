import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesOTPField = createMultipleTypes(typesMd, [
  'Root',
  'Input',
  'Separator',
] as const)
