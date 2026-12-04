export interface NavItem {
  title: string
  href: string
  badge?: string
}

export interface NavSection {
  title: string
  items: ReadonlyArray<NavItem>
}

export const DOCS_NAV: ReadonlyArray<NavSection> = [
  {
    title: 'Overview',
    items: [
      { title: 'Quick Start', href: '/overview/quick-start' },
      { title: 'About', href: '/overview/about' },
      { title: 'Accessibility', href: '/overview/accessibility' },
      { title: 'Architecture', href: '/overview/architecture' },
    ],
  },
  {
    title: 'Handbook',
    items: [
      { title: 'Styling', href: '/handbook/styling' },
      { title: 'Animation', href: '/handbook/animation' },
      { title: 'Composition', href: '/handbook/composition' },
      { title: 'Customization', href: '/handbook/customization' },
      { title: 'Forms', href: '/handbook/forms' },
      { title: 'TypeScript', href: '/handbook/typescript' },
    ],
  },
  {
    title: 'Utils',
    items: [
      { title: 'DirectionProvider', href: '/utils/direction-provider' },
      { title: 'CSPProvider', href: '/utils/csp-provider' },
    ],
  },
  {
    title: 'Components',
    items: [
      { title: 'Accordion', href: '/components/accordion' },
      { title: 'Alert Dialog', href: '/components/alert-dialog' },
      { title: 'Autocomplete', href: '/components/autocomplete' },
      { title: 'Avatar', href: '/components/avatar' },
      { title: 'Button', href: '/components/button' },
      { title: 'Checkbox', href: '/components/checkbox' },
      { title: 'Checkbox Group', href: '/components/checkbox-group' },
      { title: 'Collapsible', href: '/components/collapsible' },
      { title: 'Combobox', href: '/components/combobox' },
      { title: 'Context Menu', href: '/components/context-menu' },
      { title: 'Dialog', href: '/components/dialog' },
      { title: 'Drawer', href: '/components/drawer' },
      { title: 'Field', href: '/components/field' },
      { title: 'Fieldset', href: '/components/fieldset' },
      { title: 'Form', href: '/components/form' },
      { title: 'Input', href: '/components/input' },
      { title: 'Menu', href: '/components/menu' },
      { title: 'Menubar', href: '/components/menubar' },
      { title: 'Meter', href: '/components/meter' },
      { title: 'Navigation Menu', href: '/components/navigation-menu' },
      { title: 'Number Field', href: '/components/number-field' },
      { title: 'OTP Field', href: '/components/otp-field' },
      { title: 'Password Field', href: '/components/password-field' },
      { title: 'Popover', href: '/components/popover' },
      { title: 'Preview Card', href: '/components/preview-card' },
      { title: 'Progress', href: '/components/progress' },
      { title: 'Radio Group', href: '/components/radio-group' },
      { title: 'Scroll Area', href: '/components/scroll-area' },
      { title: 'Select', href: '/components/select' },
      { title: 'Separator', href: '/components/separator' },
      { title: 'Slider', href: '/components/slider' },
      { title: 'Switch', href: '/components/switch' },
      { title: 'Tabs', href: '/components/tabs' },
      { title: 'Toast', href: '/components/toast' },
      { title: 'Toggle', href: '/components/toggle' },
      { title: 'Toggle Group', href: '/components/toggle-group' },
      { title: 'Toolbar', href: '/components/toolbar' },
      { title: 'Tooltip', href: '/components/tooltip' },
      { title: 'Roadmap', href: '/components/roadmap', badge: 'Pre-1.0' },
    ],
  },
]

export const FLAT_NAV_ITEMS: ReadonlyArray<NavItem & { section: string }> = DOCS_NAV.flatMap(
  (section) => section.items.map((item) => ({ ...item, section: section.title })),
)

export function getPrevNextNav(pathname: string): {
  prev?: NavItem & { section: string }
  next?: NavItem & { section: string }
} {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const index = FLAT_NAV_ITEMS.findIndex((item) => item.href === normalized)
  if (index === -1) {
    return {}
  }
  return {
    prev: index > 0 ? FLAT_NAV_ITEMS[index - 1] : undefined,
    next: index < FLAT_NAV_ITEMS.length - 1 ? FLAT_NAV_ITEMS[index + 1] : undefined,
  }
}
