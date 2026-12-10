import { createMultipleTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesFileField = createMultipleTypes(typesMd, [
  'Root',
  'Dropzone',
  'Trigger',
  'HiddenInput',
  'Clear',
  'Announcement',
  'ItemList',
  'Item',
  'ItemPreview',
  'ItemName',
  'ItemSize',
  'ItemDelete',
] as const)
