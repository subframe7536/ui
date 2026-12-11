import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesSegmentedControl = createMultipleTypes(typesMd, [
  'Root',
  'Item',
  'Indicator',
] as const)
