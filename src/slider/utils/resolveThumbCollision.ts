import { getPushedThumbValues } from './getPushedThumbValues'
import { clamp } from './helpers'

export type ThumbCollisionBehavior = 'push' | 'swap' | 'none'

export interface ResolveThumbCollisionResult {
  value: number | Array<number>
  thumbIndex: number
  didSwap: boolean
}

export function resolveThumbCollision(
  behavior: ThumbCollisionBehavior,
  values: ReadonlyArray<number>,
  currentValues: ReadonlyArray<number> | null | undefined,
  initialValues: ReadonlyArray<number> | null | undefined,
  pressedIndex: number,
  nextValue: number,
  min: number,
  max: number,
  step: number,
  minStepsBetweenValues: number,
): ResolveThumbCollisionResult {
  const activeValues = currentValues ?? values
  const range = activeValues.length > 1

  if (!range) {
    return {
      value: nextValue,
      thumbIndex: 0,
      didSwap: false,
    }
  }

  const minValueDifference = step * minStepsBetweenValues

  if (behavior === 'push') {
    return {
      value: getPushedThumbValues(
        activeValues,
        pressedIndex,
        nextValue,
        min,
        max,
        step,
        minStepsBetweenValues,
      ),
      thumbIndex: pressedIndex,
      didSwap: false,
    }
  }

  // Shared by `swap` and `none`.
  const candidateValues = activeValues.slice()
  const previousNeighbor = candidateValues[pressedIndex - 1]
  const nextNeighbor = candidateValues[pressedIndex + 1]
  const lowerBound =
    previousNeighbor !== undefined && previousNeighbor !== null
      ? previousNeighbor + minValueDifference
      : min
  const upperBound =
    nextNeighbor !== undefined && nextNeighbor !== null ? nextNeighbor - minValueDifference : max
  const pressedValueAfterClamp = Number(clamp(nextValue, lowerBound, upperBound).toFixed(12))
  candidateValues[pressedIndex] = pressedValueAfterClamp

  let targetIndex = pressedIndex
  if (behavior === 'swap') {
    const pressedValue = activeValues[pressedIndex]!
    const epsilon = 1e-7
    if (
      nextValue > pressedValue &&
      nextNeighbor !== undefined &&
      nextNeighbor !== null &&
      nextValue >= nextNeighbor - epsilon
    ) {
      targetIndex += 1
    } else if (
      nextValue < pressedValue &&
      previousNeighbor !== undefined &&
      previousNeighbor !== null &&
      nextValue <= previousNeighbor + epsilon
    ) {
      targetIndex -= 1
    }
  }

  if (targetIndex === pressedIndex) {
    return { value: candidateValues, thumbIndex: pressedIndex, didSwap: false }
  }

  const initialValuesForPush = (initialValues ?? values).slice(0, candidateValues.length)
  initialValuesForPush[pressedIndex] = pressedValueAfterClamp
  const nextValueForTarget =
    targetIndex > pressedIndex
      ? Math.max(nextValue, candidateValues[targetIndex]!)
      : Math.min(nextValue, candidateValues[targetIndex]!)
  const adjustedValues = getPushedThumbValues(
    candidateValues,
    targetIndex,
    nextValueForTarget,
    min,
    max,
    step,
    minStepsBetweenValues,
    initialValuesForPush,
  )

  const previousValue = adjustedValues[pressedIndex - 1]
  const nextValueAfter = adjustedValues[pressedIndex + 1]
  const neighborLowerBound = Math.max(
    previousValue !== undefined && previousValue !== null
      ? previousValue + minValueDifference
      : min,
    min + pressedIndex * minValueDifference,
  )
  const neighborUpperBound = Math.min(
    nextValueAfter !== undefined && nextValueAfter !== null
      ? nextValueAfter - minValueDifference
      : max,
    max - (adjustedValues.length - 1 - pressedIndex) * minValueDifference,
  )
  const restoredValue = clamp(pressedValueAfterClamp, neighborLowerBound, neighborUpperBound)
  adjustedValues[pressedIndex] = Number(restoredValue.toFixed(12))

  return { value: adjustedValues, thumbIndex: targetIndex, didSwap: true }
}
