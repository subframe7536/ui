import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesTooltip = createMultipleTypes(typesMd, [
  'Root',
  'Trigger',
  'Portal',
  'Positioner',
  'Popup',
  'Arrow',
  'Provider',
  'Viewport',
  'createHandle',
  'Handle',
] as const)
