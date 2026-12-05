import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesSelect = createMultipleTypes(typesMd, [
  'Arrow',
  'Backdrop',
  'Clear',
  'Empty',
  'FilterProvider',
  'Group',
  'GroupLabel',
  'Icon',
  'Input',
  'Item',
  'ItemIndicator',
  'ItemText',
  'Label',
  'List',
  'Popup',
  'Portal',
  'Positioner',
  'Root',
  'ScrollDownArrow',
  'ScrollUpArrow',
  'Separator',
  'Trigger',
  'Value',
  'useFilter',
] as const)
