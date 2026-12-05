import { createTypes } from '../../../src/utils/createTypes'

import typesMd from './types.md?raw'

export const TypesInput = createTypes(typesMd, 'Input')
