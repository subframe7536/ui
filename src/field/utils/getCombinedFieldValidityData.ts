import type { FieldValidityData } from '../../internals/field-root-context'

export function getCombinedFieldValidityData(
  validityData: FieldValidityData,
  invalid: boolean | undefined,
): FieldValidityData {
  return {
    ...validityData,
    state: { ...validityData.state, valid: !invalid && validityData.state.valid },
  }
}
