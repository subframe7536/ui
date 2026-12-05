import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesAutocomplete = createMultipleTypes(typesMd, [
  'Root',
  'Value',
  'Trigger',
  'Input',
  'InputGroup',
  'Icon',
  'Clear',
  'List',
  'Status',
  'Portal',
  'Backdrop',
  'Positioner',
  'Popup',
  'Arrow',
  'Group',
  'GroupLabel',
  'Item',
  'Row',
  'Collection',
  'Empty',
  'Separator',
  'useFilter',
  'useFilteredItems',
] as const)
