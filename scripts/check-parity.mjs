#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC_DIR = path.join(ROOT, 'src')
const DOCS_DIR = path.join(ROOT, 'docs')
const BASE_UI_SRC = path.join(ROOT, 'ref', 'base-ui', 'packages', 'react', 'src')

/** React-only utilities intentionally excluded from @subf/ui (SolidJS 2.0). */
const EXCLUDED_BASE_UI_MODULES = new Set(['merge-props', 'use-render'])

/** Provider / utility modules whose docs live under docs/pages/utils/. */
const UTILS_DOC_MODULES = new Set(['csp-provider', 'direction-provider'])

/** Modules that intentionally share a docs page with a companion module. */
const DOC_PAGE_ALIASES = {
  radio: 'radio-group',
}

/** Modules that do not require an interactive visual demo under docs/src/demos/. */
const NO_DEMO_MODULES = new Set(['csp-provider', 'radio'])

/** React-specific or internal store test suites that do not apply to SolidJS 2.0. */
const IGNORED_TEST_PATTERNS = [/\.react17$/, /^store$/]

/**
 * Parse CLI arguments.
 */
function parseArgs(argv) {
  const args = {
    component: null,
    json: false,
    strict: false,
    showClean: false,
    help: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === '--json') {
      args.json = true
    } else if (token === '--strict') {
      args.strict = true
    } else if (token === '--all' || token === '--show-clean') {
      args.showClean = true
    } else if (token === '--help' || token === '-h') {
      args.help = true
    } else if (token === '--component' || token === '-c') {
      args.component = argv[i + 1] ?? null
      i += 1
    } else if (token.startsWith('--component=')) {
      args.component = token.slice('--component='.length)
    }
  }

  return args
}

function readTextIfExists(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8')
  } catch {
    return null
  }
}

/**
 * Recursively collect all files under a directory, returning paths relative to dir.
 */
function walkFiles(dir, prefix = '') {
  if (!fs.existsSync(dir)) {
    return []
  }
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, rel))
    } else if (entry.isFile()) {
      results.push(rel)
    }
  }
  return results.sort()
}

/**
 * Strip single-line and block comments from TypeScript source for safer regex parsing.
 */
function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\])\/\/.*$/gm, '$1')
}

/**
 * Parse public module directories re-exported from an index.ts file.
 */
function parseIndexModules(indexPath) {
  const text = readTextIfExists(indexPath)
  if (!text) {
    return []
  }
  const clean = stripComments(text)
  const modules = new Set()
  const regex = /export\s+\*\s+from\s+['"]\.\/([^'"]+)['"]/g
  for (const match of clean.matchAll(regex)) {
    const mod = match[1]
    if (mod && mod !== 'types') {
      modules.add(mod)
    }
  }
  return [...modules].sort()
}

/**
 * Parse named value exports from an index.parts.ts (or index.ts) file.
 * Ignores `export type` declarations.
 */
function parseExportedNames(filePath) {
  const text = readTextIfExists(filePath)
  if (!text) {
    return []
  }
  const clean = stripComments(text)
  const names = new Set()

  // export { Foo as Bar, Baz } from '...'
  const braceExportRegex = /export\s+(?!type\b)\{([^}]+)\}/g
  for (const match of clean.matchAll(braceExportRegex)) {
    const body = match[1] ?? ''
    for (const rawItem of body.split(',')) {
      const item = rawItem.trim()
      if (!item || item.startsWith('type ')) {
        continue
      }
      const asMatch = item.match(/\bas\s+([A-Za-z0-9_$]+)$/)
      if (asMatch) {
        names.add(asMatch[1])
      } else {
        const plainMatch = item.match(/^([A-Za-z0-9_$]+)$/)
        if (plainMatch) {
          names.add(plainMatch[1])
        }
      }
    }
  }

  // export * as Namespace from '...'
  const nsExportRegex = /export\s+\*\s+as\s+([A-Za-z0-9_$]+)\s+from/g
  for (const match of clean.matchAll(nsExportRegex)) {
    names.add(match[1])
  }

  // export const / function / class / enum Name
  const declExportRegex = /export\s+(?:const|let|var|function|class|enum)\s+([A-Za-z0-9_$]+)/g
  for (const match of clean.matchAll(declExportRegex)) {
    names.add(match[1])
  }

  return [...names].sort()
}

/**
 * Parse exported keys from a *DataAttributes.ts or *CssVars.ts file.
 * Supports both `export enum Foo { key = '...' }` and `export const key = ...`.
 */
function parseAttributeKeys(filePath) {
  const text = readTextIfExists(filePath)
  if (!text) {
    return []
  }
  const clean = stripComments(text)
  const keys = new Set()

  // Pattern 1: export enum Foo { key = '...', ... }
  const enumRegex = /export\s+enum\s+[A-Za-z0-9_$]+\s*\{([\s\S]*?)\}/g
  for (const match of clean.matchAll(enumRegex)) {
    const body = match[1] ?? ''
    for (const member of body.matchAll(/^\s*([A-Za-z0-9_$]+)\s*=/gm)) {
      keys.add(member[1])
    }
  }

  // Pattern 2: export const key = ...
  const constRegex = /export\s+const\s+([A-Za-z0-9_$]+)\s*=/g
  for (const match of clean.matchAll(constRegex)) {
    keys.add(match[1])
  }

  // Pattern 3: export { a, b as c } from '...'
  const reExportRegex = /export\s+(?!type\b)\{([^}]+)\}/g
  for (const match of clean.matchAll(reExportRegex)) {
    const body = match[1] ?? ''
    for (const rawItem of body.split(',')) {
      const item = rawItem.trim()
      if (!item || item.startsWith('type ')) {
        continue
      }
      const asMatch = item.match(/\bas\s+([A-Za-z0-9_$]+)$/)
      keys.add(asMatch ? asMatch[1] : item)
    }
  }

  return [...keys].sort()
}

/**
 * Normalize a relative file path by filename (e.g. `root/SelectRootDataAttributes.ts` -> `SelectRootDataAttributes.ts`).
 */
function indexByBasename(relPaths) {
  const map = new Map()
  for (const rel of relPaths) {
    const base = path.basename(rel)
    map.set(base, rel)
  }
  return map
}

function diffSets(expected, actual) {
  const actualSet = new Set(actual)
  const expectedSet = new Set(expected)
  return {
    missing: expected.filter((item) => !actualSet.has(item)),
    extra: actual.filter((item) => !expectedSet.has(item)),
  }
}

function checkModule(mod, context) {
  const baseDir = path.join(BASE_UI_SRC, mod)
  const localDir = path.join(SRC_DIR, mod)
  const issues = []

  // 1. Package / Build / Root index wiring
  const wiringMissing = []
  if (!context.rootExports.has(mod)) {
    wiringMissing.push('src/index.ts')
  }
  if (!context.pkgExports.has(`./${mod}`)) {
    wiringMissing.push('package.json#exports')
  }
  if (!context.tsdownText.includes(`'./src/${mod}/index.ts'`)) {
    wiringMissing.push('tsdown.config.ts')
  }
  if (wiringMissing.length > 0) {
    issues.push({ category: 'wiring', message: `Missing exports in: ${wiringMissing.join(', ')}` })
  }

  // 2. Sub-components / Parts (index.parts.ts + index.ts)
  const basePartsFile = path.join(baseDir, 'index.parts.ts')
  const localPartsFile = path.join(localDir, 'index.parts.ts')
  const baseHasParts = fs.existsSync(basePartsFile)
  const localHasParts = fs.existsSync(localPartsFile)
  const baseIndexExports = parseExportedNames(path.join(baseDir, 'index.ts'))
  const localIndexExports = parseExportedNames(path.join(localDir, 'index.ts'))
  const indexExportDiff = diffSets(baseIndexExports, localIndexExports)

  let partsDiff = { missing: [], extra: [] }
  if (baseHasParts) {
    const baseParts = parseExportedNames(basePartsFile)
    const localParts = localHasParts ? parseExportedNames(localPartsFile) : []
    partsDiff = diffSets(baseParts, localParts)
    if (!localHasParts) {
      issues.push({ category: 'parts', message: 'Missing index.parts.ts' })
    } else if (partsDiff.missing.length > 0) {
      issues.push({
        category: 'parts',
        message: `Missing sub-components in index.parts.ts: ${partsDiff.missing.join(', ')}`,
      })
    }
    if (indexExportDiff.missing.length > 0) {
      issues.push({
        category: 'exports',
        message: `Missing exports in src/${mod}/index.ts: ${indexExportDiff.missing.join(', ')}`,
      })
    }
  } else {
    partsDiff = indexExportDiff
    if (partsDiff.missing.length > 0) {
      issues.push({
        category: 'parts',
        message: `Missing exports in index.ts: ${partsDiff.missing.join(', ')}`,
      })
    }
  }

  // 3. Data Attributes (*DataAttributes.ts)
  const baseFiles = walkFiles(baseDir)
  const localFiles = walkFiles(localDir)

  const baseDataAttrFiles = indexByBasename(
    baseFiles.filter((f) => f.endsWith('DataAttributes.ts')),
  )
  const localDataAttrFiles = indexByBasename(
    localFiles.filter((f) => f.endsWith('DataAttributes.ts')),
  )

  const missingDataAttrFiles = []
  const missingDataAttrKeys = {}

  for (const [basename, baseRel] of baseDataAttrFiles.entries()) {
    const localRel = localDataAttrFiles.get(basename)
    if (!localRel) {
      missingDataAttrFiles.push(basename)
      continue
    }
    const baseKeys = parseAttributeKeys(path.join(baseDir, baseRel))
    const localKeys = parseAttributeKeys(path.join(localDir, localRel))
    const keyDiff = diffSets(baseKeys, localKeys)
    if (keyDiff.missing.length > 0) {
      missingDataAttrKeys[basename] = keyDiff.missing
    }
  }

  if (missingDataAttrFiles.length > 0) {
    issues.push({
      category: 'data-attributes',
      message: `Missing DataAttributes files: ${missingDataAttrFiles.join(', ')}`,
    })
  }
  for (const [file, keys] of Object.entries(missingDataAttrKeys)) {
    issues.push({
      category: 'data-attributes',
      message: `Missing keys in ${file}: ${keys.join(', ')}`,
    })
  }

  // 4. CSS Variables (*CssVars.ts)
  const baseCssVarFiles = indexByBasename(baseFiles.filter((f) => f.endsWith('CssVars.ts')))
  const localCssVarFiles = indexByBasename(localFiles.filter((f) => f.endsWith('CssVars.ts')))

  const missingCssVarFiles = []
  const missingCssVarKeys = {}

  for (const [basename, baseRel] of baseCssVarFiles.entries()) {
    const localRel = localCssVarFiles.get(basename)
    if (!localRel) {
      missingCssVarFiles.push(basename)
      continue
    }
    const baseKeys = parseAttributeKeys(path.join(baseDir, baseRel))
    const localKeys = parseAttributeKeys(path.join(localDir, localRel))
    const keyDiff = diffSets(baseKeys, localKeys)
    if (keyDiff.missing.length > 0) {
      missingCssVarKeys[basename] = keyDiff.missing
    }
  }

  if (missingCssVarFiles.length > 0) {
    issues.push({
      category: 'css-vars',
      message: `Missing CssVars files: ${missingCssVarFiles.join(', ')}`,
    })
  }
  for (const [file, keys] of Object.entries(missingCssVarKeys)) {
    issues.push({
      category: 'css-vars',
      message: `Missing keys in ${file}: ${keys.join(', ')}`,
    })
  }

  // 5. Test Suites (*.test.ts / *.test.tsx)
  const isTestFile = (f) => /\.test\.tsx?$/.test(f)
  const normalizeTestName = (f) => path.basename(f).replace(/\.test\.tsx?$/, '')
  const isIgnoredTest = (name) => IGNORED_TEST_PATTERNS.some((re) => re.test(name))

  const baseTests = baseFiles
    .filter(isTestFile)
    .map(normalizeTestName)
    .filter((name) => !isIgnoredTest(name))
  const localTests = localFiles.filter(isTestFile).map(normalizeTestName)
  const testDiff = diffSets([...new Set(baseTests)].sort(), [...new Set(localTests)].sort())

  if (testDiff.missing.length > 0) {
    issues.push({
      category: 'tests',
      message: `Missing test suites: ${testDiff.missing.join(', ')}`,
    })
  }

  // 6. Documentation & Demos
  const docSlug = DOC_PAGE_ALIASES[mod] ?? mod
  const docSubdir = UTILS_DOC_MODULES.has(docSlug) ? 'utils' : 'components'
  const docRelPath = `docs/pages/${docSubdir}/${docSlug}.mdx`
  const docFullPath = path.join(ROOT, docRelPath)
  const docContent = readTextIfExists(docFullPath)
  const docHref = `/${docSubdir}/${docSlug}`

  const docMissing = []
  if (!docContent) {
    docMissing.push(`missing ${docRelPath}`)
  } else {
    if (!context.navText.includes(`'${docHref}'`) && !context.navText.includes(`"${docHref}"`)) {
      docMissing.push(`not linked in docs/src/nav.ts (${docHref})`)
    }
    if (!docContent.includes('<PropsTable')) {
      docMissing.push('missing <PropsTable>')
    }
    if (baseDataAttrFiles.size > 0 && !docContent.includes('<DataAttributesTable')) {
      docMissing.push('missing <DataAttributesTable>')
    }
    if (baseCssVarFiles.size > 0 && !docContent.includes('<CssVarsTable')) {
      docMissing.push('missing <CssVarsTable>')
    }
    if (!NO_DEMO_MODULES.has(mod)) {
      const demoDir = path.join(DOCS_DIR, 'src', 'demos', docSlug)
      const utilDemoFile = path.join(DOCS_DIR, 'src', 'demos', 'utils', `${docSlug}.tsx`)
      const demos = walkFiles(demoDir).filter((f) => /\.tsx?$/.test(f))
      if (demos.length === 0 && !fs.existsSync(utilDemoFile)) {
        docMissing.push(`missing demos in docs/src/demos/${docSlug}/`)
      }
    }
  }

  if (docMissing.length > 0) {
    issues.push({
      category: 'docs',
      message: docMissing.join('; '),
    })
  }

  return {
    module: mod,
    status: issues.length === 0 ? 'pass' : 'gaps',
    counts: {
      baseTests: baseTests.length,
      localTests: localTests.length,
      baseDataAttrFiles: baseDataAttrFiles.size,
      localDataAttrFiles: localDataAttrFiles.size,
      baseCssVarFiles: baseCssVarFiles.size,
      localCssVarFiles: localCssVarFiles.size,
    },
    parts: partsDiff,
    missingIndexExports: indexExportDiff.missing,
    missingDataAttrFiles,
    missingDataAttrKeys,
    missingCssVarFiles,
    missingCssVarKeys,
    missingTests: testDiff.missing,
    docMissing,
    issues,
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2))

  if (args.help) {
    console.log(
      [
        'Usage: node scripts/check-parity.mjs [options]',
        '',
        'Mechanically checks @subf/ui against ref/base-ui for missing:',
        '  - package/build exports (src/index.ts, package.json, tsdown.config.ts)',
        '  - sub-components / parts (index.parts.ts / index.ts)',
        '  - data-* attributes (*DataAttributes.ts & index.ts re-exports)',
        '  - CSS variables (*CssVars.ts & index.ts re-exports)',
        '  - colocated test suites (*.test.ts / *.test.tsx)',
        '  - MDX docs, API tables, nav entries, and demos',
        '',
        'Options:',
        '  -c, --component <name>  Check a single module (e.g. select, toast)',
        '  --all, --show-clean     Include modules with 0 gaps in text output',
        '  --json                  Print machine-readable JSON report',
        '  --strict                Exit with code 1 if any migrated module has gaps',
        '  -h, --help              Show this help message',
      ].join('\n'),
    )
    process.exit(0)
  }

  if (!fs.existsSync(BASE_UI_SRC)) {
    console.error(
      `Base UI submodule not found at ${path.relative(ROOT, BASE_UI_SRC)}.\nRun: git submodule update --init ref/base-ui`,
    )
    process.exit(args.strict ? 1 : 0)
  }

  const baseModules = parseIndexModules(path.join(BASE_UI_SRC, 'index.ts')).filter(
    (m) => !EXCLUDED_BASE_UI_MODULES.has(m),
  )
  const localRootExports = parseIndexModules(path.join(SRC_DIR, 'index.ts'))
  const localDirs = new Set(
    fs
      .readdirSync(SRC_DIR, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name),
  )

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  const context = {
    rootExports: new Set(localRootExports),
    pkgExports: new Set(Object.keys(pkg.exports ?? {})),
    tsdownText: readTextIfExists(path.join(ROOT, 'tsdown.config.ts')) ?? '',
    navText: readTextIfExists(path.join(DOCS_DIR, 'src', 'nav.ts')) ?? '',
  }

  const targetModules = args.component ? [args.component] : baseModules
  const migrated = []
  const unmigrated = []

  for (const mod of targetModules) {
    if (!baseModules.includes(mod)) {
      console.error(`Unknown Base UI module: "${mod}"`)
      process.exit(1)
    }
    if (localDirs.has(mod)) {
      migrated.push(checkModule(mod, context))
    } else {
      unmigrated.push(mod)
    }
  }

  const withGaps = migrated.filter((r) => r.issues.length > 0)
  const cleanCount = migrated.length - withGaps.length
  const totalIssues = withGaps.reduce((sum, r) => sum + r.issues.length, 0)

  if (args.json) {
    console.log(
      JSON.stringify(
        {
          summary: {
            totalBaseUiModules: baseModules.length,
            migratedCount: migrated.length,
            unmigratedCount: unmigrated.length,
            cleanCount,
            modulesWithGaps: withGaps.length,
            totalIssues,
          },
          unmigrated,
          results: migrated,
        },
        null,
        2,
      ),
    )
  } else {
    console.log(
      `Base UI Parity Check — ${migrated.length}/${baseModules.length} modules migrated (${cleanCount} clean, ${withGaps.length} with gaps, ${unmigrated.length} not yet migrated)\n`,
    )

    const displayList = args.showClean || args.component ? migrated : withGaps
    for (const r of displayList) {
      const icon = r.issues.length === 0 ? 'PASS' : 'GAPS'
      console.log(
        `[${icon}] ${r.module} (tests: ${r.counts.localTests}/${r.counts.baseTests}, data-attrs: ${r.counts.localDataAttrFiles}/${r.counts.baseDataAttrFiles}, css-vars: ${r.counts.localCssVarFiles}/${r.counts.baseCssVarFiles})`,
      )
      for (const issue of r.issues) {
        console.log(`  - [${issue.category}] ${issue.message}`)
      }
    }

    if (withGaps.length === 0 && !args.showClean && !args.component) {
      console.log('All migrated modules passed mechanical parity checks with 0 gaps.')
    }

    if (unmigrated.length > 0) {
      console.log(`\nNot yet migrated (${unmigrated.length}): ${unmigrated.join(', ')}`)
    }
  }

  if (args.strict && totalIssues > 0) {
    process.exit(1)
  }
}

main()
