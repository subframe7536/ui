# @subf/ui 可执行迁移与研发计划

本计划基于 [`.agents/status.md`](./status.md) 当前进度、[`.agents/architect.md`](./architect.md) 41 模块目标架构、[`AGENTS.md`](../AGENTS.md) 工程规范以及 [`.agents/skills/base-ui-parity/SKILL.md`](./skills/base-ui-parity/SKILL.md) 1:1 迁移标准制定，将剩余 **39 个公开模块（37 个组件 + 2 个 Provider）** 与缺失的内部原语拆分为按依赖顺序排列、可独立交付与验证的里程碑（Milestone）。

具体实现模式同时参考：
- **`subframe7536/ui` 最新提交**（`77b6bec` → `795644b` → `b868869` → `7c0d428`）：纯 SolidJS 2.0 原生 JSX、`render` 多态、延迟退出动画查询、分离式 `Handle` 与全量共置测试。
- **`kobaltedev/kobalte` v2（Solid 2.0）**：DOM 顺序集合注册、SSR ID 回退、`onSettled` 布局测量、表单 reset 监听、安全区多边形（safe-area polygon）与 Solid 2.0 严格模式规避经验——但保持 `@subf/ui` **零外部 runtime 依赖（仅 `@floating-ui/dom`）**，不引入 `@solid-primitives/*` 或 `<Polymorphic as>`。

---

## 1. 当前基线与目标差距

- **已交付（PoC，2 / 41）**：`Dialog`（10 测试套件 / 72 用例）、`Select`（18 测试套件）及 `src/internals/`（11 个核心原语 + 11 个 overlay 引擎模块）。
- **验证基线**：29 个测试文件 / 139 个测试通过；`pnpm run qa`、`pnpm run build`、`pnpm run docs:build`（13 个预渲染路由）全绿。
- **待补齐项**：
  1. **文档同步**：`Dialog.createHandle` / `Dialog.Handle` 与 `Select.ScrollUpArrow` / `Select.ScrollDownArrow` 的 MDX 文档和交互 Demo；`docs/pages/components/roadmap.mdx` 对齐 41 模块清单。
  2. **跨组件延期测试**：`Dialog` × (`Popover` / `Menu` / `Tooltip` / `Form`)，`Select` × (`Field` / `Form`)。
  3. **缺失基础原语**：`DirectionProvider`、`CSPProvider`、`internals/button-behavior`、`internals/composite`、`internals/timeout-manager`、`internals/press-and-hold`、`internals/labelable-provider`、`internals/form-reset`、`internals/field-root-context`、`internals/form-context`、`internals/item-equality`、`internals/filter`、`internals/overlay/handle`、`internals/overlay/safe-polygon`。
  4. **剩余 37 个公开组件**：按 Wave 1（21）→ Wave 2（6）→ Wave 3（10）推进。

---

## 2. SolidJS 2.0 实现规范与参考模式

### 2.1 沿用 `subframe7536/ui` 最新提交模式

1. **纯原生 JSX + 局部 `<Render>` 包装**：支持 `render` 传 HTML 标签字符串（`dynamic(() => props.render)`）或渲染函数（`untrack(() => props.render(p, state()))`）；使用 `omit(props, ...)` 透传剩余属性；按钮类 part 在 `render` 为非 `'button'` 字符串时默认 `isNativeButton = false`。
2. **原生组合能力**：`ref={[props.ref, internalRef]}`、`class` 直接支持 Solid 2 `ClassValue` 及 `(state) => ClassValue`；事件显式使用 `composeHandlers(props.onXxx, internalHandler)` 并尊重 `event.preventBaseUIHandler()`；惰性 `const state = () => ({ ... })`（无状态 part 复用 `EMPTY_STATE`）。
3. **退出动画与定位稳定性（参考 `b868869`）**：
   - 使用 `createTransitionStatus` 驱动 `data-open` / `data-closed` / `data-starting-style` / `data-ending-style`，并在 `data-ending-style` flush 到 DOM 后的下一帧再查询 `getAnimations()`。
   - Floating 定位与瞬时高亮态在 `ctx.mounted()` 期间保持有效，仅在彻底 unmount 或重新打开时重置。
4. **真实 DOM `id` 同步与多实例清理守卫**：`Label` / `Title` / `Description` 在 `createEffect` 中读取 `node?.getAttribute('id') || undefined`，卸载时按 `if (domId && untrack(ctx.xxxId) === domId)` 守卫清理。
5. **规避 `REACTIVE_WRITE_IN_OWNED_SCOPE`（参考 `DialogHandle`）**：禁止在组件体或 `createMemo` 中同步写 signal；分离式 handle 采用“同步写入普通数组/Map（`registerRootSync`）+ `createEffect` 内 `attachRoot` 更新 signal”的两段式注册。
6. **Pointer / Touch / Shadow DOM 语义**：忽略非主键点击（`event.button !== 0`）；outside-press 使用 `event.composedPath()` 兼容 Shadow DOM；区分 `pointerType === 'touch'` 避免移动端滚动误触发。

### 2.2 借鉴 `kobalte2` 的 SolidJS 2.0 工程实践（轻量化内化至 `src/internals/`）

1. **DOM 顺序集合注册（参考 `kobalte2/primitives/create-dom-collection`）**：
   - Solid 2.0 微任务批量更新下，并发 `registerItem` 必须使用**函数式 setter**（`setItems((prev) => ...)`）配合 `latest(items)` 读取最新值，防止后写入覆盖先注册项。
   - 使用 `compareDocumentPosition`（`findDOMIndex`）按真实 DOM 顺序维护列表，支撑 `internals/composite`（`RadioGroup`、`ToggleGroup`、`Tabs`、`Toolbar`、`Accordion`、`Menu`、`Menubar`、`Combobox`）。
2. **SSR 关联 ID 回退（参考 `kobalte2/form-control/create-form-control.tsx`）**：
   - 服务端不执行 `createEffect`，`label` / `description` / `error` 在 SSR 阶段无法通过 effect 注册 ID。
   - 在 `internals/labelable-provider` 与 `Field` 中，客户端优先使用已注册的真实 DOM ID，SSR 阶段（`isServer`）回退到确定性默认 ID，确保无 JS/首屏 HTML 的 `for` / `aria-labelledby` / `aria-describedby` 完整且零 hydration mismatch。
3. **`onSettled` 布局测量（参考 `kobalte2/tabs/tabs-indicator.tsx`）**：
   - 使用 Solid 2.0 `onSettled` 配合 `ResizeObserver` 在 DOM 提交后计算几何尺寸，用于 `Tabs.Indicator`、`Collapsible.Panel` / `Accordion.Panel` 尺寸 CSS 变量及 `ScrollArea` 滚动条比例，避免首帧闪烁和 `STRICT_READ_UNTRACKED` 警告。
4. **原生 `<form>` 重置监听（参考 `kobalte2` `createFormResetListener`）**：
   - 在 `internals/form-reset.ts` 封装原生 `form.addEventListener('reset', ...)` 监听，统一接入 `Input`、`Checkbox`、`CheckboxGroup`、`RadioGroup`、`Switch`、`Select`、`Slider`、`NumberField`、`OTPField`、`PasswordField`、`Combobox`。
5. **悬停安全区多边形（参考 `kobalte2/tooltip/utils.ts` `getTooltipSafeArea`）**：
   - 在 `internals/overlay/safe-polygon.ts` 实现基于锚点与浮层矩形的安全多边形命中检测，服务 `Tooltip`、`PreviewCard`、`Popover`（hover 触发）以及 `Menu` 多级子菜单。
6. **Solid 2.0 严格模式红线**：
   - 所有事件回调、外部 listener 通知与 handle 查询均用 `untrack(...)` 包裹，避免 `STRICT_READ_UNTRACKED`。
   - 禁止在 `createMemo` 内部触发回调写入外部 signal（参考 Kobalte 2 `#769` 教训）。

---

## 3. 单任务交付标准（Definition of Done）

每个里程碑 / PR 必须严格按 `.agents/skills/base-ui-parity/SKILL.md` 完成 7 维度闭环：

1. **目录与导出 1:1**：`src/<component>/<part>/<Component><Part>.tsx`、`index.parts.ts`、`index.ts`、合并 `export namespace <Component><Part>`、`*DataAttributes.ts`、`*CssVars.ts`；在 `src/index.ts`、`tsdown.config.ts`（ESM+DTS 与 `.jsx` 双入口）和 `package.json`（`exports`）注册 subpath。
2. **注释与 JSDoc 完整**：保留并迁移上游 `mui/base-ui` 所有组件/Props/State/DataAttributes/CssVars JSDoc 及关键行为注释。
3. **测试全量迁移**：共置 `<Component><Part>.test.tsx`，覆盖可控/非可控、ARIA、所有 `data-*` 与 CSS 变量、键盘映射、pointer/touch、`eventDetails.cancel()` / `allowPropagation()`、`preventBaseUIHandler()`、`render` 字符串与函数形式；单测需使用 `flush()` 验证状态收敛。
4. **文档与 Demo 同步**：新增 `docs/pages/components/<component>.mdx`（Anatomy、全 part `<PropsTable>` / `<DataAttributesTable>` / `<CssVarsTable>`、键盘/a11y 说明）与 `docs/src/demos/<component>/*.tsx`，更新 `docs/src/nav.ts` 与 `docs/pages/components/roadmap.mdx`。
5. **状态追踪更新**：同步更新 `.agents/status.md`（已交付列表、测试数、延期项）及本文件进度勾选；若新增内部原语，同步更新 `.agents/architect.md`。
6. **质量门禁全绿**：
   ```bash
   pnpm run qa && pnpm run test && pnpm run build && pnpm run docs:build
   ```

---

## 4. 分阶段可执行拆解计划

### Phase 0：基线对齐与共享基础设施（解阻塞 Wave 1–3）

- [ ] **M0.1 文档与路线图同步**
  - 在 `docs/pages/components/dialog.mdx` 补充 `Dialog.createHandle` / `Dialog.Handle` API 表及分离式触发器交互 Demo。
  - 在 `docs/pages/components/select.mdx` 补充 `Select.ScrollUpArrow` / `Select.ScrollDownArrow` API 表及长列表滚动 Demo。
  - 更新 `docs/pages/components/roadmap.mdx`，使其与 `.agents/architect.md` 的 41 模块（含 `DirectionProvider`、`CSPProvider`、`Avatar`、`Button`、`Form`、`Field`、`Fieldset`、`Input`、`Toolbar`、`ScrollArea`、`OTPField`、`PasswordField`）完全一致。

- [ ] **M0.2 Layer 0 全局上下文 Providers（2 个公开模块）**
  - `src/direction-provider/`（`DirectionProvider`）+ `src/internals/direction-context.ts`，并与现有 `src/internals/overlay/direction.ts` 打通。
  - `src/csp-provider/`（`CSPProvider`）+ `src/internals/csp-context.ts`（为 `ScrollArea` / `Slider` / `NumberField` 内联样式提供 `nonce`）。
  - 注册 subpath 导出、共置测试与文档。

- [ ] **M0.3 核心交互与 Overlay 共享原语**
  - `src/internals/button-behavior.ts`：统一 `nativeButton`、非 `<button>` 标签的 `role="button"` / `tabindex` / `Enter`+`Space` 激活 / `aria-disabled` + `data-disabled` 逻辑（复用于 `Dialog.Trigger`、`Select.Trigger` 及后续所有按钮 part）。
  - `src/internals/timeout-manager.ts`：可取消定时器管理（服务 `Tooltip`、`PreviewCard`、`ScrollArea`、`Toast`、`NavigationMenu`）。
  - `src/internals/composite.ts`：基于 `kobalte2` DOM 顺序集合模式（函数式 setter + `latest()` + `compareDocumentPosition`），实现 1D/2D roving tabindex 与 `aria-activedescendant` 导航、循环/跳过禁用项、RTL 镜像。
  - `src/internals/press-and-hold.ts`：长按自动连发指针控制器（服务 `NumberField`、`Select.ScrollArrow`）。
  - `src/internals/overlay/handle.ts`：从 `DialogHandle` 抽离通用分离式触发器 Handle 基类（复用于 `AlertDialog`、`Drawer`、`Popover`、`Tooltip`、`PreviewCard`、`Menu`）。
  - `src/internals/overlay/safe-polygon.ts`：参考 `kobalte2` `getTooltipSafeArea` 实现锚点-浮层安全区多边形检测。

- [ ] **M0.4 表单与数据检索内部原语**
  - `src/internals/labelable-provider.ts`：统一控件与 `<label>` 关联（含 `isServer` SSR 默认 ID 回退）。
  - `src/internals/form-reset.ts`：原生 `<form>` `reset` 事件监听与非可控状态复位。
  - `src/internals/field-root-context.ts` & `src/internals/form-context.ts`：字段状态（`disabled` / `valid` / `dirty` / `touched` / `filled` / `focused`）与表单校验/错误汇总契约。
  - `src/internals/item-equality.ts` & `src/internals/filter.ts`：自定义 `isItemEqualToValue` / `itemToStringLabel` / `Intl.Collator` 过滤引擎（并与现有 `Select` 对齐）。

---

### Phase 1：Wave 1 — 叶子原语、表单体系与展开/布局组件（21 个组件）

- [ ] **M1.1 展示与动作叶子组件（5 个）**
  - `Separator`（`orientation` + ARIA `separator`）
  - `Button`（基于 `internals/button-behavior`，支持 `focusableWhenDisabled`）
  - `Avatar`（`Root`、`Image`、`Fallback`，图片加载状态机与 SSR 兼容）
  - `Progress`（`Root`、`Label`、`Track`、`Indicator`、`Value`，含 `labelable-provider` 与 `Intl.NumberFormat`）
  - `Meter`（`Root`、`Label`、`Track`、`Indicator`、`Value`）

- [ ] **M1.2 表单核心基础设施（4 个）+ 解除延期测试**
  - `Form`（原生约束校验、外部 `errors`、`onClearErrors`、`onFormSubmit`、`validationMode`）
  - `Field`（`Root`、`Label`、`Control`、`Description`、`Error`、`Validity`、`Item`，接入 `field-root-context`、`labelable-provider` 与 `form-reset`）
  - `Fieldset`（`Root`、`Legend`，`aria-labelledby` 与组级 `disabled`）
  - `Input`（对接 `Field` 状态、`onValueChange`、`REASONS` 与 `form-reset`）
  - **回补延期测试**：接入 `Select` × `Field`/`Form` 与 `Dialog` × `Form` 集成测试，并更新 `Select` 支持 `Field` 状态联动与表单 reset。

- [ ] **M1.3 二元与切换表单控件（4 个）**
  - `Switch`（`Root`、`Thumb`，`HiddenInput` + `Field` + `form-reset`）
  - `Checkbox`（`Root`、`Indicator`，支持 `indeterminate`、`parent`、`HiddenInput` + `Field`）
  - `CheckboxGroup`（共享 `value[]`、`allValues`、父级全选/半选联动）
  - `Toggle`（独立或受 `ToggleGroup` 控制的 `aria-pressed` 按钮）

- [ ] **M1.4 组选择控件（3 个）**
  - `ToggleGroup`（单选/多选 + `internals/composite` 键盘导航 + `DirectionProvider`）
  - `Radio`（`Root`、`Indicator`）
  - `RadioGroup`（`HiddenInput`、`Field`、`form-reset`、`internals/composite` 方向键自动选中与 roving focus）

- [ ] **M1.5 展开与导航布局组件（4 个）**
  - `Collapsible`（`Root`、`Trigger`、`Panel`，`createTransitionStatus` + `onSettled` 测量 `--collapsible-panel-height` / `--collapsible-panel-width`、`hiddenUntilFound`）
  - `Accordion`（`Root`、`Item`、`Header`、`Trigger`、`Panel`，复用 `Collapsible` 机制 + `internals/composite` 标题导航）
  - `Tabs`（`Root`、`List`、`Tab`、`Indicator`、`Panel`，`internals/composite`、`activateOnFocus`、参考 `kobalte2` `onSettled` + `ResizeObserver` 计算 `--active-tab-*` CSS 变量）
  - `Toolbar`（`Root`、`Button`、`Link`、`Separator`、`Group`、`Input`，`internals/composite` + `DirectionProvider`）

- [ ] **M1.6 自定义滚动容器（1 个）**
  - `ScrollArea`（`Root`、`Viewport`、`Content`、`Scrollbar`、`Thumb`、`Corner`，接入 `DirectionProvider`、`CSPProvider`、`timeout-manager`、`ResizeObserver`、溢出 `data-overflow-*` 与拖拽滚动）

---

### Phase 2：Wave 2 — 浮层与反馈组件（6 个组件）

- [ ] **M2.1 警示对话框（1 个）**
  - `AlertDialog`（复用 `Dialog` 核心原语与 `overlay/handle`，默认 `role="alertdialog"` 且禁用点击外部关闭，支持嵌套与分离式触发器）

- [ ] **M2.2 锚定弹出层与提示（2 个）+ 解除延期测试**
  - `Popover`（`Root`、`Trigger`、`Portal`、`Backdrop`、`Positioner`、`Popup`、`Arrow`、`Title`、`Description`、`Close`、`Viewport`、`createHandle`；支持点击与 hover 触发、`safe-polygon`、`modal` 与 `trap-focus`）
  - `Tooltip`（`Provider`、`Root`、`Trigger`、`Portal`、`Positioner`、`Popup`、`Arrow`、`Viewport`、`createHandle`；基于 `timeout-manager` 实现 Provider 延迟组 warmup/cooldown、`safe-polygon` 与 hoverable popup）
  - **回补延期测试**：补齐 `Dialog` × `Popover`、`Dialog` × `Tooltip` 跨浮层嵌套与焦点恢复测试。

- [ ] **M2.3 悬停预览卡片与抽屉（2 个）**
  - `PreviewCard`（`Root`、`Trigger`、`Portal`、`Backdrop`、`Positioner`、`Popup`、`Arrow`、`Viewport`、`createHandle`；hover/focus 延迟触发 + `safe-polygon`）
  - `Drawer`（复用 `Dialog` 栈/焦点/滚动锁/Handle 能力 + 指针滑动手势速度判定、多方向 `swipeDirection` 与 `snapPoints` 吸附）

- [ ] **M2.4 通知队列系统（1 个）**
  - `Toast`（`Provider`、`Portal`、`Viewport`、`Root`、`Content`、`Title`、`Description`、`Action`、`Close`、`createToastManager` / `useToastManager`；参考 `kobalte2/toast` 队列与倒计时暂停/恢复机制 + 滑动关闭 + `createTransitionStatus` + ARIA live region）

---

### Phase 3：Wave 3 — 菜单、选择器与高级输入组件（10 个组件）

- [ ] **M3.1 菜单核心（1 个）+ 解除延期测试**
  - `Menu`（`Root`、`Trigger`、`Portal`、`Backdrop`、`Positioner`、`Popup`、`Arrow`、`Item`、`LinkItem`、`Group`、`GroupLabel`、`RadioGroup`、`RadioItem`、`RadioItemIndicator`、`CheckboxItem`、`CheckboxItemIndicator`、`Separator`、`SubmenuRoot`、`SubmenuTrigger`、`createHandle`）
  - 集成 `overlay-stack`、`floating`、`composite`、`typeahead`、`safe-polygon` 多级子菜单与分离式触发器。
  - **回补延期测试**：补齐 `Dialog` × `Menu` 跨组件交互测试（至此 `Dialog` 与 `Select` 所有延期跨组件测试全部清零）。

- [ ] **M3.2 菜单扩展（2 个）**
  - `ContextMenu`（基于 `Menu`，右键 `contextmenu` 触发 + `(clientX, clientY)` 虚拟锚点定位 + 移动端长按）
  - `Menubar`（基于 `Menu` + 水平 `internals/composite` 导航栏 + 子菜单 hover 自动切换）

- [ ] **M3.3 导航菜单（1 个）**
  - `NavigationMenu`（`Root`、`List`、`Item`、`Trigger`、`Content`、`Link`、`Portal`、`Backdrop`、`Positioner`、`Popup`、`Viewport`、`Arrow`、`Icon`；共享 Viewport 切换、方向态 `data-activation-direction`、`timeout-manager`）

- [ ] **M3.4 可过滤选择器（2 个）**
  - `Combobox`（`Root`、`Value`、`Input`、`Trigger`、`Clear`、`Icon`、`Portal`、`Backdrop`、`Positioner`、`Popup`、`List`、`Empty`、`Status`、`Item`、`ItemIndicator`、`Group`、`GroupLabel`、`Separator`、`Collection`、`Row`、`Chips`、`Chip`、`ChipRemove`、`Arrow`；接入 `filter`、`item-equality`、`composite`、`Field`、`form-reset`、`scroll-into-view`）
  - `Autocomplete`（复用 `Combobox` 核心引擎，自由文本输入模式、内联补全 `inline` 与 `Field`/`Form` 联动）

- [ ] **M3.5 高级表单输入（4 个）**
  - `PasswordField`（`Root`、`Input`、`Toggle`、`Icon`，密码可见性切换 + `Field` 联动）
  - `OTPField`（参考 `kobalte2/otp-field` 单隐藏输入或槽位同步策略，多格聚焦、粘贴拆分、退格回退、密码管理器偏移与 `Field`/`form-reset`）
  - `Slider`（`Root`、`Control`、`Track`、`Indicator`、`Thumb`、`Value`、`Label`，单/多滑块、RTL、`DirectionProvider`、指针拖拽与步进计算、`HiddenInput`、`Field`）
  - `NumberField`（`Root`、`Group`、`Input`、`Increment`、`Decrement`、`ScrubArea`、`ScrubAreaCursor`，`press-and-hold` 长按连发、`Intl.NumberFormat` 本地化解析/格式化、Pointer Lock 拖拽调值、`Field`/`form-reset`）

---

### Phase 4：Pre-1.0 收尾与全量发布就绪

- [ ] **M4.1 全量跨组件集成与 SSR / Hydration 验证**
  - 核查 `.agents/status.md` 中所有延期项清零（41 / 41 模块均达 Base UI 1:1 parity）。
  - 为全部 41 个模块补充 SSR 预渲染与客户端 hydration 无报错校验，覆盖 `docs:build` 全路由预渲染。

- [ ] **M4.2 打包产物与发布检查**
  - 核查 `tsdown` 产物（41 个 subpath 的 `.mjs` / `.jsx` / `.d.mts`、`sideEffects: false`、零 `internals` 泄露）。
  - 核查 `docs/src/nav.ts`、`docs/pages/components/roadmap.mdx`、`README.md` 与 `.agents/status.md` 完全一致，准备发布 `0.1.0` / `1.0.0`。

---

## 5. 执行与维护约定

1. **按序推进，单次聚焦 1 个里程碑**（大型组件如 `Menu`、`Combobox`、`NumberField` 可按单组件拆 PR，保持单 PR 可审查）。
2. **启动每个里程碑前**：先按 `.agents/skills/base-ui-parity/SKILL.md` Phase 1 sparse-clone 对应上游 `mui/base-ui` 目录，生成完整审计矩阵；涉及 Solid 2.0 复杂响应式或 DOM 边缘场景时，对照 `kobalte2` 对应模块确认实现细节。
3. **完成每个里程碑后**：勾选本文件对应 `- [x]` 条目，并同步更新 `.agents/status.md`（及 `.agents/architect.md` 如有新增内部原语）。
