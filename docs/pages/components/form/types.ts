import { createTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesForm = createTypes(typesMd, 'Form')
