import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesProgress = createMultipleTypes(typesMd, [
  'Root',
  'Track',
  'Indicator',
  'Value',
  'Label',
] as const)
