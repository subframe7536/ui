import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesDirectionProvider = createMultipleTypes(typesMd, [
  'DirectionProvider',
  'useDirection',
] as const)
