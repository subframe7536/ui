import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesDrawer = createMultipleTypes(typesMd, [
  'Backdrop',
  'Close',
  'Content',
  'Description',
  'Indent',
  'IndentBackground',
  'Popup',
  'Portal',
  'Provider',
  'Root',
  'SwipeArea',
  'Title',
  'Trigger',
  'Viewport',
  'VirtualKeyboardProvider',
  'createHandle',
  'Handle',
] as const)
