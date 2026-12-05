import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesRadioGroup = createMultipleTypes(typesMd, [
  'RadioGroup',
  'Root',
  'Indicator',
] as const)
