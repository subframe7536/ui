import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesAccordion = createMultipleTypes(typesMd, [
  'Root',
  'Item',
  'Header',
  'Trigger',
  'Panel',
] as const)
