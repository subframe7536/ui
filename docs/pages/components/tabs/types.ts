import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesTabs = createMultipleTypes(typesMd, [
  'Root',
  'List',
  'Tab',
  'Indicator',
  'Panel',
] as const)
