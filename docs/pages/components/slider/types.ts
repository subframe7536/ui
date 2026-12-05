import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesSlider = createMultipleTypes(typesMd, [
  'Root',
  'Label',
  'Value',
  'Control',
  'Track',
  'Thumb',
  'Indicator',
] as const)
