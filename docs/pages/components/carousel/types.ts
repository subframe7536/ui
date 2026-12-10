import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesCarousel = createMultipleTypes(typesMd, [
  'Root',
  'Viewport',
  'Track',
  'Item',
  'Previous',
  'Next',
  'IndicatorGroup',
  'Indicator',
  'AutoplayTrigger',
] as const)
