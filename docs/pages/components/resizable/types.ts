import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesResizable = createMultipleTypes(typesMd, [
  'Root',
  'Panel',
  'Handle',
  'usePanel',
] as const)
