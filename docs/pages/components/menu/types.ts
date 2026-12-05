import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesMenu = createMultipleTypes(typesMd, [
  'Arrow',
  'Backdrop',
  'CheckboxItem',
  'CheckboxItemIndicator',
  'Group',
  'GroupLabel',
  'Item',
  'LinkItem',
  'Popup',
  'Portal',
  'Positioner',
  'RadioGroup',
  'RadioItem',
  'RadioItemIndicator',
  'Root',
  'SubmenuRoot',
  'Trigger',
  'Viewport',
  'Separator',
  'SubmenuTrigger',
  'Handle',
  'createHandle',
  'FilterProvider',
  'Input',
  'List',
  'Clear',
  'Empty',
  'useFilter',
] as const)
