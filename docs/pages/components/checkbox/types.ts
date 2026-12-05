import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesCheckbox = createMultipleTypes(typesMd, [
  'Root',
  'Indicator',
] as const)
