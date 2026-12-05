import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesSwitch = createMultipleTypes(typesMd, [
  'Root',
  'Thumb',
] as const)
