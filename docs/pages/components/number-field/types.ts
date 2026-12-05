import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesNumberField = createMultipleTypes(typesMd, [
  'Root',
  'Group',
  'Increment',
  'Decrement',
  'Input',
  'ScrubArea',
  'ScrubAreaCursor',
] as const)
