import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesMeter = createMultipleTypes(typesMd, [
  'Indicator',
  'Label',
  'Root',
  'Track',
  'Value',
] as const)
