#!/usr/bin/env node
// oxlint-disable no-console

import fs from 'node:fs'
import path from 'node:path'

import { parseSync } from 'vite'

const __dirname = import.meta.dirname
const ROOT = path.resolve(__dirname, '..')
const SRC_DIR = path.join(ROOT, 'src')
const DOCS_PAGES_DIR = path.join(ROOT, 'docs', 'pages')

const UTILS_MODULES = new Set(['csp-provider', 'direction-provider'])
const IGNORED_SRC_DIRS = new Set(['internals', 'types', 'test-util'])

const SINGLE_COMPONENT_MODULES = new Map([
  ['button', 'Button'],
  ['checkbox-group', 'CheckboxGroup'],
  ['csp-provider', 'CSPProvider'],
  ['form', 'Form'],
  ['input', 'Input'],
  ['menubar', 'Menubar'],
  ['separator', 'Separator'],
  ['textarea', 'Textarea'],
  ['toggle', 'Toggle'],
  ['toggle-group', 'ToggleGroup'],
])

const DISPLAY_TITLES = new Map([
  ['csp-provider', 'CSP Provider'],
  ['direction-provider', 'Direction Provider'],
  ['otp-field', 'OTP Field'],
])

const MODULE_TYPES_EXPORT_NAME = new Map([
  ['csp-provider', 'TypesCSPProvider'],
  ['direction-provider', 'TypesDirectionProvider'],
  ['otp-field', 'TypesOTPField'],
])

const IGNORED_BASE_TYPES = new Set([
  'BaseUIComponentProps',
  'BaseUIComponentPropsWithState',
  'HTMLProps',
  'Record',
  'JSX.HTMLAttributes',
  'JSX.ButtonHTMLAttributes',
  'JSX.InputHTMLAttributes',
  'JSX.TextareaHTMLAttributes',
  'JSX.LabelHTMLAttributes',
  'JSX.FormHTMLAttributes',
  'JSX.FieldsetHTMLAttributes',
  'JSX.AnchorHTMLAttributes',
  'JSX.ImgHTMLAttributes',
  'ElementPropsOf',
  'ComponentProps',
  'Omit',
  'Partial',
  'Pick',
  'Required',
])

const astCache = new Map()

function readFile(filePath) {
  return fs.readFileSync(filePath, 'utf8')
}

function parseFile(filePath) {
  if (astCache.has(filePath)) {
    return astCache.get(filePath)
  }
  const code = readFile(filePath)
  const ast = parseSync(filePath, code)
  const entry = { code, ast }
  astCache.set(filePath, entry)
  return entry
}

function resolveTsFile(baseDir, spec) {
  const raw = path.resolve(baseDir, spec)
  const candidates = [
    raw,
    `${raw}.tsx`,
    `${raw}.ts`,
    path.join(raw, 'index.tsx'),
    path.join(raw, 'index.ts'),
  ]
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) {
      return c
    }
  }
  return null
}

function kebabToPascal(str) {
  return str
    .split('-')
    .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : ''))
    .join('')
}

function getDisplayTitle(mod) {
  if (DISPLAY_TITLES.has(mod)) {
    return DISPLAY_TITLES.get(mod)
  }
  return mod
    .split('-')
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(' ')
}

function getTypesExportName(mod) {
  if (MODULE_TYPES_EXPORT_NAME.has(mod)) {
    return MODULE_TYPES_EXPORT_NAME.get(mod)
  }
  return `Types${kebabToPascal(mod)}`
}

/**
 * Extract the immediately preceding JSDoc block comment for a given AST node start offset.
 */
function extractJsDoc(code, nodeStart) {
  const before = code.slice(0, nodeStart).trimEnd()
  if (!before.endsWith('*/')) {
    return { description: '', defaultValue: undefined, deprecated: undefined, typeTag: undefined }
  }
  const endIdx = before.length - 2
  const startIdx = before.lastIndexOf('/**', endIdx)
  if (startIdx === -1) {
    return { description: '', defaultValue: undefined, deprecated: undefined, typeTag: undefined }
  }
  const body = before.slice(startIdx + 3, endIdx)
  if (body.includes('*/')) {
    return { description: '', defaultValue: undefined, deprecated: undefined, typeTag: undefined }
  }
  const rawLines = body.split('\n').map((line) => line.replace(/^\s*\*\s?/, '').trimEnd())

  const descLines = []
  let defaultValue
  let deprecated
  let typeTag

  for (const line of rawLines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('Documentation:')) {
      continue
    }
    if (trimmed.startsWith('@default')) {
      const val = trimmed.replace(/^@default\s*/, '').trim()
      if (val) {
        defaultValue = val
      }
      continue
    }
    if (trimmed.startsWith('@deprecated')) {
      deprecated = trimmed.replace(/^@deprecated\s*/, '').trim() || 'Deprecated.'
      continue
    }
    if (trimmed.startsWith('@type')) {
      const m = trimmed.match(/^@type\s*\{([^}]+)\}/)
      if (m) {
        typeTag = m[1].trim()
      }
      continue
    }
    if (
      trimmed.startsWith('@param') ||
      trimmed.startsWith('@returns') ||
      trimmed.startsWith('@example') ||
      trimmed.startsWith('@see') ||
      trimmed.startsWith('@internal') ||
      trimmed.startsWith('@ignore')
    ) {
      continue
    }
    descLines.push(trimmed)
  }

  // Collapse paragraphs while preserving line breaks cleanly
  const description = localizeBaseUiLinks(
    descLines
      .join('\n')
      .replaceAll(/\n{3,}/g, '\n\n')
      .trim(),
  )

  return { description, defaultValue, deprecated, typeTag }
}

const BASE_UI_PAGE_LINK =
  /https:\/\/base-ui\.com\/react\/(components|handbook|overview|utils)\/([\w-]+)/g

/**
 * JSDoc keeps upstream's links to Base UI pages. Point the ones these docs also have at the local
 * page, so the API reference links within the site.
 */
function localizeBaseUiLinks(text) {
  return text.replaceAll(BASE_UI_PAGE_LINK, (url, section, slug) =>
    fs.existsSync(path.join(DOCS_PAGES_DIR, section, slug)) ? `/${section}/${slug}` : url,
  )
}

function formatTypeText(raw) {
  let text = raw
    .replaceAll(/\/\*[\s\S]*?\*\//g, '')
    .replaceAll(/\/\/[^\n]*/g, '')
    .replaceAll(/\s+/g, ' ')
    .trim()
  // Strip outer leading pipe from multiline unions
  text = text.replace(/^\|\s*/, '')
  // Strip trailing `| undefined`
  text = text.replaceAll(/\s*\|\s*undefined\b/g, '').trim()
  // Strip wrapping parens if it's just `(X)` without arrow
  if (text.startsWith('(') && text.endsWith(')') && !text.includes('=>')) {
    let depth = 0
    let balanced = true
    for (let i = 0; i < text.length - 1; i += 1) {
      if (text[i] === '(') {
        depth += 1
      } else if (text[i] === ')') {
        depth -= 1
      }
      if (depth === 0) {
        balanced = false
        break
      }
    }
    if (balanced) {
      text = text.slice(1, -1).trim()
    }
  }
  return text
}

function escapeTableCell(str) {
  return str
    .replaceAll('|', String.raw`\|`)
    .replaceAll(/\r?\n+/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim()
}

function getTypeNameFromNode(node) {
  if (!node) {
    return null
  }
  if (node.type === 'Identifier') {
    return node.name
  }
  if (node.type === 'TSQualifiedName') {
    const left = getTypeNameFromNode(node.left)
    const right = getTypeNameFromNode(node.right)
    return left && right ? `${left}.${right}` : right
  }
  if (node.type === 'MemberExpression') {
    const obj = getTypeNameFromNode(node.object)
    const prop = getTypeNameFromNode(node.property)
    return obj && prop ? `${obj}.${prop}` : prop
  }
  return null
}

function getPropertyKeyName(key) {
  if (!key) {
    return null
  }
  if (key.type === 'Identifier') {
    return key.name
  }
  if (key.type === 'Literal' || key.type === 'StringLiteral') {
    return String(key.value)
  }
  return null
}

/**
 * Build import map for a file: localName -> { sourceFile, importedName }
 */
function collectImports(filePath) {
  const { ast } = parseFile(filePath)
  const dir = path.dirname(filePath)
  const imports = new Map()
  for (const stmt of ast.program.body) {
    if (stmt.type === 'ImportDeclaration' && stmt.source?.value?.startsWith('.')) {
      const target = resolveTsFile(dir, stmt.source.value)
      if (!target) {
        continue
      }
      for (const spec of stmt.specifiers ?? []) {
        if (spec.type === 'ImportSpecifier') {
          imports.set(spec.local.name, {
            sourceFile: target,
            importedName: spec.imported.name ?? spec.imported.value,
          })
        } else if (spec.type === 'ImportDefaultSpecifier') {
          imports.set(spec.local.name, {
            sourceFile: target,
            importedName: 'default',
          })
        }
      }
    }
  }
  return imports
}

/**
 * Find a declaration (interface, type alias, function, variable, class) in a file,
 * following local re-exports if needed.
 */
function findDeclaration(filePath, name, visited = new Set()) {
  const key = `${filePath}::${name}`
  if (visited.has(key)) {
    return null
  }
  visited.add(key)

  const { code, ast } = parseFile(filePath)
  const dir = path.dirname(filePath)

  for (const stmt of ast.program.body) {
    const decl = stmt.type === 'ExportNamedDeclaration' ? stmt.declaration : stmt
    if (decl) {
      if (
        (decl.type === 'TSInterfaceDeclaration' ||
          decl.type === 'TSTypeAliasDeclaration' ||
          decl.type === 'FunctionDeclaration' ||
          decl.type === 'ClassDeclaration') &&
        decl.id?.name === name
      ) {
        return { filePath, code, node: decl, outerStart: stmt.start }
      }
      if (decl.type === 'VariableDeclaration') {
        for (const d of decl.declarations) {
          if (d.id?.type === 'Identifier' && d.id.name === name) {
            return { filePath, code, node: d, outerStart: stmt.start }
          }
        }
      }
    }

    // Re-export: `export { Foo as Bar } from './x'`
    if (stmt.type === 'ExportNamedDeclaration' && stmt.source?.value?.startsWith('.')) {
      const target = resolveTsFile(dir, stmt.source.value)
      if (!target) {
        continue
      }
      for (const spec of stmt.specifiers ?? []) {
        const exported = spec.exported?.name ?? spec.exported?.value
        const local = spec.local?.name ?? spec.local?.value
        if (exported === name) {
          const found = findDeclaration(target, local, visited)
          if (found) {
            return found
          }
        }
      }
    }

    // `export * from './x'`
    if (stmt.type === 'ExportAllDeclaration' && stmt.source?.value?.startsWith('.')) {
      const target = resolveTsFile(dir, stmt.source.value)
      if (!target) {
        continue
      }
      const found = findDeclaration(target, name, visited)
      if (found) {
        return found
      }
    }
  }

  // Check imports in this file
  const imports = collectImports(filePath)
  if (imports.has(name)) {
    const imp = imports.get(name)
    return findDeclaration(imp.sourceFile, imp.importedName, visited)
  }

  return null
}

/**
 * Extract props from a TSInterfaceDeclaration or TSTypeAliasDeclaration (recursively).
 */
function extractPropsFromTypeNode(filePath, code, typeNode, propsMap, meta, visited = new Set()) {
  if (!typeNode) {
    return
  }

  if (typeNode.type === 'TSInterfaceDeclaration') {
    const visitKey = `${filePath}::iface::${typeNode.id?.name}`
    if (visited.has(visitKey)) {
      return
    }
    visited.add(visitKey)

    // Process extends first so own props override inherited ones
    for (const heritage of typeNode.extends ?? []) {
      const baseName = getTypeNameFromNode(heritage.expression)
      if (baseName === 'BaseUIComponentProps' || baseName === 'BaseUIComponentPropsWithState') {
        meta.extendsBaseUI = true
        const typeArgs = heritage.typeArguments?.params ?? heritage.typeParameters?.params ?? []
        if (typeArgs[0]) {
          meta.baseTag = formatTypeText(code.slice(typeArgs[0].start, typeArgs[0].end)).replaceAll(
            /^['"]|['"]$/g,
            '',
          )
        }
        if (typeArgs[1]) {
          meta.baseStateType = formatTypeText(code.slice(typeArgs[1].start, typeArgs[1].end))
        }
        continue
      }
      if (baseName === 'Omit' || baseName === 'Partial' || baseName === 'Pick') {
        const typeArgs = heritage.typeArguments?.params ?? heritage.typeParameters?.params ?? []
        if (typeArgs[0]) {
          const omitted = new Set()
          if (baseName === 'Omit' && typeArgs[1]) {
            const omitText = code.slice(typeArgs[1].start, typeArgs[1].end)
            for (const m of omitText.matchAll(/['"]([^'"]+)['"]/g)) {
              omitted.add(m[1])
            }
          }
          const subMap = new Map()
          extractPropsFromTypeNode(filePath, code, typeArgs[0], subMap, meta, visited)
          for (const [k, v] of subMap) {
            if (!omitted.has(k) && !propsMap.has(k)) {
              propsMap.set(k, v)
            }
          }
        }
        continue
      }
      if (baseName && !IGNORED_BASE_TYPES.has(baseName)) {
        const simpleName = baseName.includes('.') ? baseName.split('.')[0] : baseName
        const found = findDeclaration(filePath, simpleName)
        if (found) {
          extractPropsFromTypeNode(found.filePath, found.code, found.node, propsMap, meta, visited)
        }
      }
    }

    for (const member of typeNode.body?.body ?? []) {
      extractMemberProp(code, member, propsMap)
    }
    return
  }

  if (typeNode.type === 'TSTypeAliasDeclaration') {
    const visitKey = `${filePath}::alias::${typeNode.id?.name}`
    if (visited.has(visitKey)) {
      return
    }
    visited.add(visitKey)
    extractPropsFromTypeNode(filePath, code, typeNode.typeAnnotation, propsMap, meta, visited)
    return
  }

  if (typeNode.type === 'TSTypeLiteral') {
    for (const member of typeNode.members ?? []) {
      extractMemberProp(code, member, propsMap)
    }
    return
  }

  if (typeNode.type === 'TSIntersectionType') {
    for (const sub of typeNode.types ?? []) {
      extractPropsFromTypeNode(filePath, code, sub, propsMap, meta, visited)
    }
    return
  }

  if (typeNode.type === 'TSTypeReference') {
    const refName = getTypeNameFromNode(typeNode.typeName)
    if (!refName) {
      return
    }
    if (refName === 'BaseUIComponentProps' || refName === 'BaseUIComponentPropsWithState') {
      meta.extendsBaseUI = true
      const typeArgs = typeNode.typeArguments?.params ?? typeNode.typeParameters?.params ?? []
      if (typeArgs[0]) {
        meta.baseTag = formatTypeText(code.slice(typeArgs[0].start, typeArgs[0].end)).replaceAll(
          /^['"]|['"]$/g,
          '',
        )
      }
      if (typeArgs[1]) {
        meta.baseStateType = formatTypeText(code.slice(typeArgs[1].start, typeArgs[1].end))
      }
      return
    }
    if (refName === 'Omit' || refName === 'Partial' || refName === 'Pick') {
      const typeArgs = typeNode.typeArguments?.params ?? typeNode.typeParameters?.params ?? []
      if (typeArgs[0]) {
        const omitted = new Set()
        if (refName === 'Omit' && typeArgs[1]) {
          const omitText = code.slice(typeArgs[1].start, typeArgs[1].end)
          for (const m of omitText.matchAll(/['"]([^'"]+)['"]/g)) {
            omitted.add(m[1])
          }
        }
        const subMap = new Map()
        extractPropsFromTypeNode(filePath, code, typeArgs[0], subMap, meta, visited)
        for (const [k, v] of subMap) {
          if (!omitted.has(k)) {
            if (refName === 'Partial') {
              propsMap.set(k, { ...v, required: false })
            } else {
              propsMap.set(k, v)
            }
          }
        }
      }
      return
    }
    if (IGNORED_BASE_TYPES.has(refName)) {
      return
    }
    const simpleName = refName.includes('.') ? refName.split('.')[0] : refName
    const found = findDeclaration(filePath, simpleName)
    if (found) {
      extractPropsFromTypeNode(found.filePath, found.code, found.node, propsMap, meta, visited)
    }
  }
}

function extractMemberProp(code, member, propsMap) {
  if (member.type !== 'TSPropertySignature' && member.type !== 'TSMethodSignature') {
    return
  }
  const propName = getPropertyKeyName(member.key)
  if (!propName) {
    return
  }

  const jsdoc = extractJsDoc(code, member.start)
  let typeStr = 'unknown'
  if (member.type === 'TSPropertySignature' && member.typeAnnotation?.typeAnnotation) {
    const ann = member.typeAnnotation.typeAnnotation
    typeStr = formatTypeText(code.slice(ann.start, ann.end))
  } else if (member.type === 'TSMethodSignature') {
    const params = (member.params ?? []).map((p) => code.slice(p.start, p.end)).join(', ')
    const ret = member.returnType?.typeAnnotation
      ? code.slice(member.returnType.typeAnnotation.start, member.returnType.typeAnnotation.end)
      : 'void'
    typeStr = formatTypeText(`(${params}) => ${ret}`)
  }

  let description = jsdoc.description
  if (jsdoc.deprecated) {
    description = description
      ? `${description} (Deprecated: ${jsdoc.deprecated})`
      : `Deprecated: ${jsdoc.deprecated}`
  }

  const required = !member.optional && jsdoc.defaultValue === undefined

  // Preserve existing description if overridden without a new JSDoc
  const prev = propsMap.get(propName)
  propsMap.set(propName, {
    name: propName,
    type: typeStr,
    defaultValue: jsdoc.defaultValue ?? prev?.defaultValue,
    required,
    description: description || prev?.description || '',
  })
}

/**
 * Add SolidJS 2.0 BaseUIComponentProps (`class`, `style`, `render`) when a component extends BaseUIComponentProps.
 */
function appendBaseUIProps(propsMap, meta) {
  if (!meta.extendsBaseUI) {
    return
  }
  const stateType = meta.baseStateType || 'Record<string, never>'
  if (!propsMap.has('class')) {
    propsMap.set('class', {
      name: 'class',
      type: `ClassValue | ((state: ${stateType}) => ClassValue)`,
      defaultValue: undefined,
      required: false,
      description:
        "CSS class value applied to the element, or a function that returns a class based on the component's state.",
    })
  }
  if (!propsMap.has('style')) {
    propsMap.set('style', {
      name: 'style',
      type: `JSX.CSSProperties | string | ((state: ${stateType}) => JSX.CSSProperties | string | undefined)`,
      defaultValue: undefined,
      required: false,
      description:
        "Inline style applied to the element, or a function that returns styles based on the component's state.",
    })
  }
  if (!propsMap.has('render')) {
    propsMap.set('render', {
      name: 'render',
      type: `ComponentRenderProp<HTMLProps, ${stateType}>`,
      defaultValue: undefined,
      required: false,
      description:
        "Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`.",
    })
  }
}

/**
 * Extract DataAttributes or CssVars from a dedicated TS file.
 */
function extractConstantDocs(filePath, visited = new Set()) {
  if (!filePath || !fs.existsSync(filePath) || visited.has(filePath)) {
    return []
  }
  visited.add(filePath)
  const { code, ast } = parseFile(filePath)
  const dir = path.dirname(filePath)
  const rows = []
  for (const stmt of ast.program.body) {
    if (
      stmt.type === 'ExportAllDeclaration' &&
      !stmt.exported &&
      stmt.source?.value?.startsWith('.')
    ) {
      const target = resolveTsFile(dir, stmt.source.value)
      if (target) {
        rows.push(...extractConstantDocs(target, visited))
      }
      continue
    }
    if (
      stmt.type === 'ExportNamedDeclaration' &&
      stmt.declaration?.type === 'VariableDeclaration'
    ) {
      const jsdoc = extractJsDoc(code, stmt.start)
      for (const decl of stmt.declaration.declarations) {
        if (decl.init && (decl.init.type === 'Literal' || decl.init.type === 'StringLiteral')) {
          rows.push({
            name: String(decl.init.value),
            type: jsdoc.typeTag || '-',
            description: jsdoc.description || '',
          })
        }
      }
    } else if (
      stmt.type === 'ExportNamedDeclaration' &&
      stmt.declaration?.type === 'TSEnumDeclaration'
    ) {
      for (const member of stmt.declaration.body?.members ?? stmt.declaration.members ?? []) {
        const jsdoc = extractJsDoc(code, member.start)
        if (
          member.initializer &&
          (member.initializer.type === 'Literal' || member.initializer.type === 'StringLiteral')
        ) {
          rows.push({
            name: String(member.initializer.value),
            type: jsdoc.typeTag || '-',
            description: jsdoc.description || '',
          })
        }
      }
    }
  }
  return rows
}

/**
 * Extract function/hook parameters and description.
 */
function extractFunctionDoc(declInfo, exportName) {
  const { code, node, outerStart } = declInfo
  const jsdoc = extractJsDoc(code, outerStart)
  const params = []

  const fnNode =
    node.type === 'FunctionDeclaration'
      ? node
      : node.type === 'VariableDeclarator' &&
          (node.init?.type === 'ArrowFunctionExpression' ||
            node.init?.type === 'FunctionExpression')
        ? node.init
        : null

  if (fnNode) {
    for (const p of fnNode.params ?? []) {
      let paramName = ''
      let optional = false
      let typeStr = 'unknown'
      let defaultVal

      let target = p
      if (p.type === 'AssignmentPattern') {
        target = p.left
        defaultVal = formatTypeText(code.slice(p.right.start, p.right.end))
        optional = true
      }

      if (target.type === 'Identifier') {
        paramName = target.name
        optional ||= Boolean(target.optional)
        if (target.typeAnnotation?.typeAnnotation) {
          typeStr = formatTypeText(
            code.slice(
              target.typeAnnotation.typeAnnotation.start,
              target.typeAnnotation.typeAnnotation.end,
            ),
          )
        }
      } else if (target.type === 'ObjectPattern') {
        paramName = 'options'
        optional ||= Boolean(target.optional)
        if (target.typeAnnotation?.typeAnnotation) {
          typeStr = formatTypeText(
            code.slice(
              target.typeAnnotation.typeAnnotation.start,
              target.typeAnnotation.typeAnnotation.end,
            ),
          )
        }
      }

      if (paramName) {
        params.push({
          name: paramName,
          type: typeStr,
          defaultValue: defaultVal,
          required: !optional,
          description: '',
        })
      }
    }
  }

  return {
    name: exportName,
    kind: 'function',
    description: jsdoc.description,
    params,
    props: [],
    dataAttributes: [],
    cssVariables: [],
  }
}

/**
 * Extract a component part's full API metadata.
 */
function collectIndexNamespaceExports(mod) {
  const modDir = path.join(SRC_DIR, mod)
  const indexFile = path.join(modDir, 'index.ts')
  const dataAttrMap = new Map()
  const cssVarsMap = new Map()
  if (!fs.existsSync(indexFile)) {
    return { dataAttrMap, cssVarsMap }
  }
  const { ast } = parseFile(indexFile)
  for (const stmt of ast.program.body) {
    if (
      stmt.type === 'ExportAllDeclaration' &&
      stmt.exported &&
      stmt.source?.value?.startsWith('.')
    ) {
      const expName = stmt.exported.name ?? stmt.exported.value
      const target = resolveTsFile(modDir, stmt.source.value)
      if (!expName || !target) {
        continue
      }
      if (expName.endsWith('DataAttributes')) {
        dataAttrMap.set(expName, target)
      } else if (expName.endsWith('CssVariables') || expName.endsWith('CssVars')) {
        cssVarsMap.set(expName, target)
      }
    }
  }
  return { dataAttrMap, cssVarsMap }
}

function extractPartDoc(partName, sourceFile, localSymbolName, indexNamespaces) {
  const declInfo = findDeclaration(sourceFile, localSymbolName)
  if (!declInfo) {
    return {
      name: partName,
      kind: 'component',
      description: '',
      props: [],
      params: [],
      dataAttributes: [],
      cssVariables: [],
    }
  }

  const { filePath, code, node, outerStart } = declInfo

  // Handle classes (e.g. Dialog.Handle, Popover.Handle)
  if (node.type === 'ClassDeclaration') {
    const jsdoc = extractJsDoc(code, outerStart)
    return {
      name: partName,
      kind: 'class',
      description: jsdoc.description,
      props: [],
      params: [],
      dataAttributes: [],
      cssVariables: [],
    }
  }

  // Handle hooks and factories (e.g. usePanel, createHandle)
  if (partName.startsWith('create') || partName.startsWith('use')) {
    return extractFunctionDoc(declInfo, partName)
  }

  const jsdoc = extractJsDoc(code, outerStart)

  // Locate Props type: check first parameter's type annotation, then `<localSymbolName>Props`
  let propsTypeName = null
  const fnNode =
    node.type === 'FunctionDeclaration'
      ? node
      : node.type === 'VariableDeclarator' &&
          (node.init?.type === 'ArrowFunctionExpression' ||
            node.init?.type === 'FunctionExpression')
        ? node.init
        : null

  if (fnNode?.params?.[0]?.typeAnnotation?.typeAnnotation) {
    const ann = fnNode.params[0].typeAnnotation.typeAnnotation
    if (ann.type === 'TSTypeReference') {
      const n = getTypeNameFromNode(ann.typeName)
      if (n) {
        propsTypeName = n.includes('.') ? n.replaceAll('.', '') : n
      }
    }
  }

  const propsMap = new Map()
  const meta = { extendsBaseUI: false, baseTag: undefined, baseStateType: undefined }

  const candidateNames = [propsTypeName, `${localSymbolName}Props`, `${partName}Props`].filter(
    Boolean,
  )

  for (const cand of candidateNames) {
    const foundProps = findDeclaration(filePath, cand)
    if (
      foundProps &&
      (foundProps.node.type === 'TSInterfaceDeclaration' ||
        foundProps.node.type === 'TSTypeAliasDeclaration')
    ) {
      extractPropsFromTypeNode(
        foundProps.filePath,
        foundProps.code,
        foundProps.node,
        propsMap,
        meta,
      )
      break
    }
  }

  appendBaseUIProps(propsMap, meta)

  // Find sibling DataAttributes and CssVars files
  const partDir = path.dirname(filePath)
  const baseFileName = path.basename(filePath, path.extname(filePath))
  const dataAttrFile = path.join(partDir, `${baseFileName}DataAttributes.ts`)
  const cssVarsFile = path.join(partDir, `${baseFileName}CssVars.ts`)

  let resolvedDataAttrFile = fs.existsSync(dataAttrFile) ? dataAttrFile : null
  let resolvedCssVarsFile = fs.existsSync(cssVarsFile) ? cssVarsFile : null

  if (!resolvedDataAttrFile && indexNamespaces) {
    for (const [expName, target] of indexNamespaces.dataAttrMap) {
      if (
        expName === `${localSymbolName}DataAttributes` ||
        expName.endsWith(`${partName}DataAttributes`)
      ) {
        resolvedDataAttrFile = target
        break
      }
    }
  }
  if (!resolvedCssVarsFile && indexNamespaces) {
    for (const [expName, target] of indexNamespaces.cssVarsMap) {
      if (
        expName === `${localSymbolName}CssVariables` ||
        expName === `${localSymbolName}CssVars` ||
        expName.endsWith(`${partName}CssVariables`) ||
        expName.endsWith(`${partName}CssVars`)
      ) {
        resolvedCssVarsFile = target
        break
      }
    }
  }

  const dataAttributes = extractConstantDocs(resolvedDataAttrFile)
  const cssVariables = extractConstantDocs(resolvedCssVarsFile)

  return {
    name: partName,
    kind: 'component',
    description: jsdoc.description,
    props: Array.from(propsMap.values()),
    params: [],
    dataAttributes,
    cssVariables,
  }
}

/**
 * Discover all exported parts of a module from `src/<mod>/index.parts.ts` or `src/<mod>/index.ts`.
 */
function discoverModuleExports(mod) {
  const modDir = path.join(SRC_DIR, mod)
  const partsFile = path.join(modDir, 'index.parts.ts')
  const indexFile = path.join(modDir, 'index.ts')

  const entries = []

  if (SINGLE_COMPONENT_MODULES.has(mod)) {
    const compName = SINGLE_COMPONENT_MODULES.get(mod)
    const { ast } = parseFile(indexFile)
    for (const stmt of ast.program.body) {
      if (stmt.type === 'ExportNamedDeclaration' && stmt.source?.value?.startsWith('.')) {
        const target = resolveTsFile(modDir, stmt.source.value)
        if (!target) {
          continue
        }
        for (const spec of stmt.specifiers ?? []) {
          const exported = spec.exported?.name ?? spec.exported?.value
          const local = spec.local?.name ?? spec.local?.value
          if (exported === compName) {
            entries.push({ partName: compName, sourceFile: target, localSymbolName: local })
          }
        }
      }
    }
    return entries
  }

  const scanFile = fs.existsSync(partsFile) ? partsFile : indexFile
  const { ast } = parseFile(scanFile)
  for (const stmt of ast.program.body) {
    if (stmt.type === 'ExportNamedDeclaration' && stmt.source?.value?.startsWith('.')) {
      if (stmt.exportKind === 'type') {
        continue
      }
      const target = resolveTsFile(path.dirname(scanFile), stmt.source.value)
      if (!target) {
        continue
      }
      for (const spec of stmt.specifiers ?? []) {
        if (spec.exportKind === 'type') {
          continue
        }
        const exported = spec.exported?.name ?? spec.exported?.value
        const local = spec.local?.name ?? spec.local?.value
        if (!exported) {
          continue
        }
        // Normalize DirectionProvider `Provider` -> `DirectionProvider`
        const partName =
          mod === 'direction-provider' && exported === 'Provider' ? 'DirectionProvider' : exported
        entries.push({ partName, sourceFile: target, localSymbolName: local })
      }
    }
  }

  return entries
}

function renderPartMarkdown(part) {
  const lines = []
  lines.push(`### ${part.name}`, '')
  if (part.description) {
    lines.push(part.description, '')
  }

  if (part.kind === 'function' && part.params.length > 0) {
    lines.push(
      `**${part.name} Parameters:**`,
      '',
      '| Parameter | Type | Default | Description |',
      '| :-------- | :--- | :------ | :---------- |',
    )
    for (const p of part.params) {
      const nameCell = p.required ? `${p.name}*` : p.name
      const typeCell = `\`${escapeTableCell(p.type)}\``
      const defCell = p.defaultValue ? `\`${escapeTableCell(p.defaultValue)}\`` : '-'
      const descCell = p.description ? escapeTableCell(p.description) : '-'
      lines.push(`| ${nameCell} | ${typeCell} | ${defCell} | ${descCell} |`)
    }
    lines.push('')
  }

  if (part.props.length > 0) {
    lines.push(
      `**${part.name} Props:**`,
      '',
      '| Prop | Type | Default | Description |',
      '| :--- | :--- | :------ | :---------- |',
    )
    for (const p of part.props) {
      const nameCell = p.required ? `${p.name}*` : p.name
      const typeCell = `\`${escapeTableCell(p.type)}\``
      const defCell = p.defaultValue ? `\`${escapeTableCell(p.defaultValue)}\`` : '-'
      const descCell = p.description ? escapeTableCell(p.description) : '-'
      lines.push(`| ${nameCell} | ${typeCell} | ${defCell} | ${descCell} |`)
    }
    lines.push('')
  }

  if (part.dataAttributes.length > 0) {
    lines.push(
      `**${part.name} Data Attributes:**`,
      '',
      '| Attribute | Type | Description |',
      '| :-------- | :--- | :---------- |',
    )
    for (const attr of part.dataAttributes) {
      const typeCell = attr.type ? escapeTableCell(attr.type) : '-'
      const descCell = attr.description ? escapeTableCell(attr.description) : '-'
      lines.push(`| ${attr.name} | ${typeCell} | ${descCell} |`)
    }
    lines.push('')
  }

  if (part.cssVariables.length > 0) {
    lines.push(
      `**${part.name} CSS Variables:**`,
      '',
      '| Variable | Type | Description |',
      '| :------- | :--- | :---------- |',
    )
    for (const v of part.cssVariables) {
      const typeCell = v.type ? escapeTableCell(v.type) : '-'
      const descCell = v.description ? escapeTableCell(v.description) : '-'
      lines.push(`| ${v.name} | ${typeCell} | ${descCell} |`)
    }
    lines.push('')
  }

  return lines.join('\n')
}

function generateTypesMarkdown(title, parts) {
  const lines = []
  lines.push(
    `# ${title}`,
    '',
    "[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'",
    '',
    '## API Reference',
    '',
  )
  for (const part of parts) {
    lines.push(renderPartMarkdown(part))
  }
  return `${lines.join('\n').trimEnd()}\n`
}

function generateTypesTs(mod, parts) {
  const exportName = getTypesExportName(mod)
  if (SINGLE_COMPONENT_MODULES.has(mod) && parts.length === 1) {
    const partName = parts[0].name
    return [
      "import { createTypes } from '../../../src/utils/createTypes'",
      '',
      "import typesMd from './types.md?raw'",
      '',
      `export const ${exportName} = createTypes(typesMd, '${partName}')`,
      '',
    ].join('\n')
  }

  const inlineExport = `export const ${exportName} = createMultipleTypes(typesMd, [${parts
    .map((p) => `'${p.name}'`)
    .join(', ')}] as const)`
  if (inlineExport.length <= 100) {
    return [
      "import { createMultipleTypes } from '../../../src/utils/createTypes'",
      '',
      "import typesMd from './types.md?raw'",
      '',
      inlineExport,
      '',
    ].join('\n')
  }

  const partNamesList = parts.map((p) => `  '${p.name}',`).join('\n')
  return [
    "import { createMultipleTypes } from '../../../src/utils/createTypes'",
    '',
    "import typesMd from './types.md?raw'",
    '',
    `export const ${exportName} = createMultipleTypes(typesMd, [`,
    partNamesList,
    '] as const)',
    '',
  ].join('\n')
}

function normalizeMarkdown(s) {
  if (s === null) {
    return null
  }
  return s
    .split('\n')
    .map((l) =>
      l.trimStart().startsWith('|')
        ? l
            .replaceAll(/\s*\|\s*/g, ' | ')
            .replaceAll(/:?-{2,}:?/g, ':---')
            .trim()
        : l.trimEnd(),
    )
    .join('\n')
    .trim()
}

function main() {
  const checkOnly = process.argv.includes('--check')
  const mdOnly = process.argv.includes('--md-only')

  const modules = fs
    .readdirSync(SRC_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !IGNORED_SRC_DIRS.has(d.name))
    .map((d) => d.name)
    .sort()

  const modulePartsMap = new Map()
  for (const mod of modules) {
    const exportsList = discoverModuleExports(mod)
    const indexNamespaces = collectIndexNamespaceExports(mod)
    const parts = exportsList.map((e) =>
      extractPartDoc(e.partName, e.sourceFile, e.localSymbolName, indexNamespaces),
    )
    modulePartsMap.set(mod, parts)
  }

  // RadioGroup combines RadioGroup + Radio (Root, Indicator) just like Base UI
  const radioParts = modulePartsMap.get('radio') ?? []
  const radioGroupParts = [...(modulePartsMap.get('radio-group') ?? []), ...radioParts]
  modulePartsMap.set('radio-group', radioGroupParts)

  let outOfDateCount = 0
  let totalParts = 0
  let totalProps = 0

  for (const mod of modules) {
    const section = UTILS_MODULES.has(mod) ? 'utils' : 'components'
    const targetDir = path.join(DOCS_PAGES_DIR, section, mod)
    const parts = modulePartsMap.get(mod) ?? []
    const title = getDisplayTitle(mod)

    totalParts += parts.length
    for (const p of parts) {
      totalProps += p.props.length
    }

    const mdContent = generateTypesMarkdown(title, parts)
    const tsContent = generateTypesTs(mod, parts)

    const mdPath = path.join(targetDir, 'types.md')
    const tsPath = path.join(targetDir, 'types.ts')

    if (checkOnly) {
      const existingMd = fs.existsSync(mdPath) ? readFile(mdPath) : null
      const existingTs = fs.existsSync(tsPath) ? readFile(tsPath) : null
      if (normalizeMarkdown(existingMd) !== normalizeMarkdown(mdContent)) {
        console.error(`[out-of-date] ${path.relative(ROOT, mdPath)}`)
        outOfDateCount += 1
      }
      if (
        (existingTs
          ?.replaceAll(/\s+/g, ' ')
          .replaceAll(/\[\s+/g, '[')
          .replaceAll(/,?\s*\]/g, ']')
          .trim() ?? null) !==
        tsContent
          .replaceAll(/\s+/g, ' ')
          .replaceAll(/\[\s+/g, '[')
          .replaceAll(/,?\s*\]/g, ']')
          .trim()
      ) {
        console.error(`[out-of-date] ${path.relative(ROOT, tsPath)}`)
        outOfDateCount += 1
      }
    } else {
      fs.mkdirSync(targetDir, { recursive: true })
      if (!fs.existsSync(mdPath) || readFile(mdPath) !== mdContent) {
        fs.writeFileSync(mdPath, mdContent, 'utf8')
      }
      if (!mdOnly && (!fs.existsSync(tsPath) || readFile(tsPath) !== tsContent)) {
        fs.writeFileSync(tsPath, tsContent, 'utf8')
      }
    }
  }

  if (checkOnly) {
    if (outOfDateCount > 0) {
      console.error(
        `\n${outOfDateCount} generated API doc file(s) are out of date. Run: pnpm run docs:generate`,
      )
      process.exit(1)
    }
    console.log(
      `All ${modules.length} module API docs (${totalParts} parts, ${totalProps} props) are up to date.`,
    )
  } else {
    console.log(
      `Generated API docs for ${modules.length} modules (${totalParts} parts, ${totalProps} props).`,
    )
  }
}

main()
