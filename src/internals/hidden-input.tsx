import type { JSX } from '@solidjs/web'
import { createMemo, omit } from 'solid-js'

import { invokeHandlers } from './events'
import { callHandler, VISUALLY_HIDDEN_INPUT_STYLE } from './utils'

const PROTECTED_HIDDEN_INPUT_KEYS = [
  'type',
  'checked',
  'defaultChecked',
  'value',
  'defaultValue',
  'name',
  'disabled',
  'required',
  'readOnly',
  'form',
  'children',
] as const

type ProtectedHiddenInputKey = (typeof PROTECTED_HIDDEN_INPUT_KEYS)[number]

/**
 * Safe subset of native `<input>` attributes that consumers may pass to customize a control's
 * hidden input without clobbering control-owned state, identity, or form submission invariants.
 */
export type HiddenInputCustomProps = Omit<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  ProtectedHiddenInputKey | 'style'
> & {
  style?: JSX.CSSProperties | undefined
}

export interface HiddenInputProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  style?: JSX.CSSProperties | undefined
  visuallyHidden?: boolean | undefined
  /** Optional consumer-provided customization props merged safely without overriding control invariants. */
  customProps?: HiddenInputCustomProps | undefined
}

export function dispatchClickWithModifiers(input: HTMLInputElement, event: MouseEvent): void {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    input.dispatchEvent(
      new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        composed: true,
        view: input.ownerDocument.defaultView,
        altKey: event.altKey,
        ctrlKey: event.ctrlKey,
        metaKey: event.metaKey,
        shiftKey: event.shiftKey,
      }),
    )
    return
  }

  input.click()
}

const PROTECTED_CUSTOM_PROP_SET = new Set<string>([
  ...PROTECTED_HIDDEN_INPUT_KEYS,
  'ref',
  'class',
  'style',
  'onChange',
  'onInput',
  'onFocus',
  'onBlur',
  'onInvalid',
  'onClick',
])

function stripProtectedCustomProps(
  customProps: HiddenInputCustomProps | undefined,
): Record<string, unknown> {
  if (!customProps) {
    return {}
  }
  const safe: Record<string, unknown> = {}
  for (const key of Object.keys(customProps)) {
    if (!PROTECTED_CUSTOM_PROP_SET.has(key)) {
      safe[key] = (customProps as Record<string, unknown>)[key]
    }
  }
  return safe
}

function forwardInputRef(
  refProp: JSX.Ref<HTMLInputElement> | undefined,
  el: HTMLInputElement,
): void {
  if (typeof refProp === 'function') {
    refProp(el)
  } else if (Array.isArray(refProp)) {
    for (const item of refProp) {
      forwardInputRef(item, el)
    }
  }
}

function runComposedHandler<E extends Event>(
  event: E & { currentTarget: HTMLInputElement; target: Element },
  userHandler: JSX.EventHandlerUnion<HTMLInputElement, E, any> | undefined,
  internalHandler: JSX.EventHandlerUnion<HTMLInputElement, E, any> | undefined,
): void {
  if (!userHandler && !internalHandler) {
    return
  }
  if (!userHandler) {
    callHandler(event, internalHandler as JSX.EventHandlerUnion<HTMLInputElement, E>)
    return
  }
  if (!internalHandler) {
    callHandler(event, userHandler as JSX.EventHandlerUnion<HTMLInputElement, E>)
    return
  }
  invokeHandlers(event, userHandler as JSX.EventHandlerUnion<HTMLInputElement, E>, (e) => {
    callHandler(e, internalHandler as JSX.EventHandlerUnion<HTMLInputElement, E>)
  })
}

export function HiddenInput(props: HiddenInputProps): JSX.Element {
  const rest = omit(
    props,
    'style',
    'visuallyHidden',
    'customProps',
    'ref',
    'class',
    'onChange',
    'onInput',
    'onFocus',
    'onBlur',
    'onInvalid',
    'onClick',
  )

  const safeCustomRest = createMemo(() => stripProtectedCustomProps(props.customProps))

  const mergedStyle = createMemo<JSX.CSSProperties | undefined>(() => {
    const customStyle = props.customProps?.style
    if (props.visuallyHidden === false) {
      if (!customStyle && !props.style) {
        return undefined
      }
      return {
        ...customStyle,
        ...props.style,
      }
    }
    return {
      ...customStyle,
      ...VISUALLY_HIDDEN_INPUT_STYLE,
      ...props.style,
    }
  })

  const mergedClass = createMemo(
    () => [props.class, props.customProps?.class].filter(Boolean).join(' ') || undefined,
  )

  return (
    <input
      {...safeCustomRest()}
      {...rest}
      ref={(el) => {
        forwardInputRef(props.ref, el)
        forwardInputRef(props.customProps?.ref, el)
      }}
      class={mergedClass()}
      style={mergedStyle()}
      onChange={(e) => runComposedHandler(e, props.customProps?.onChange, props.onChange)}
      onInput={(e) => runComposedHandler(e, props.customProps?.onInput, props.onInput)}
      onFocus={(e) => runComposedHandler(e, props.customProps?.onFocus, props.onFocus)}
      onBlur={(e) => runComposedHandler(e, props.customProps?.onBlur, props.onBlur)}
      onInvalid={(e) => runComposedHandler(e, props.customProps?.onInvalid, props.onInvalid)}
      onClick={(e) => runComposedHandler(e, props.customProps?.onClick, props.onClick)}
    />
  )
}
