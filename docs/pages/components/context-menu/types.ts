import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesContextMenu = createMultipleTypes(typesMd, [
  'Root',
  'Trigger',
  'Backdrop',
  'Portal',
  'Positioner',
  'Popup',
  'Arrow',
  'Group',
  'GroupLabel',
  'Item',
  'CheckboxItem',
  'CheckboxItemIndicator',
  'LinkItem',
  'RadioGroup',
  'RadioItem',
  'RadioItemIndicator',
  'SubmenuRoot',
  'SubmenuTrigger',
  'Separator',
] as const)
