import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesPasswordField = createMultipleTypes(typesMd, [
  'Root',
  'Group',
  'Input',
  'Toggle',
  'ToggleIndicator',
] as const)
