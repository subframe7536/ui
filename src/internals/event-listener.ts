type EventMapForTarget<TTarget extends EventTarget> = TTarget extends Window
  ? WindowEventMap
  : TTarget extends Document
    ? DocumentEventMap
    : TTarget extends MediaQueryList
      ? MediaQueryListEventMap
      : TTarget extends HTMLElement
        ? HTMLElementEventMap
        : TTarget extends SVGElement
          ? SVGElementEventMap
          : TTarget extends Element
            ? ElementEventMap
            : Record<string, Event>

type EventTypeForTarget<TTarget extends EventTarget> = Extract<
  keyof EventMapForTarget<TTarget>,
  string
>

export function attachEventListener<
  TTarget extends EventTarget,
  TType extends EventTypeForTarget<TTarget>,
>(
  target: TTarget | null | undefined,
  type: TType,
  listener: (event: EventMapForTarget<TTarget>[TType]) => void,
  options?: boolean | AddEventListenerOptions,
): VoidFunction
export function attachEventListener(
  target: EventTarget | null | undefined,
  type: string,
  listener: (event: Event) => void,
  options?: boolean | AddEventListenerOptions,
): VoidFunction {
  if (!target) {
    return () => {}
  }

  target.addEventListener(type, listener, options)

  return () => {
    target.removeEventListener(type, listener, options)
  }
}
