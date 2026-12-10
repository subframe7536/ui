import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesStepper = createMultipleTypes(typesMd, [
  'Root',
  'List',
  'Item',
  'Trigger',
  'Indicator',
  'Title',
  'Description',
  'Separator',
  'Content',
  'PrevTrigger',
  'NextTrigger',
] as const)
