import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesCollapsible = createMultipleTypes(typesMd, [
  'Root',
  'Trigger',
  'Panel',
] as const)
