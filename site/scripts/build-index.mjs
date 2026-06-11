import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(__dirname, '..')
const repoRoot = path.resolve(siteRoot, '..')
const referenceRoot = path.join(repoRoot, '01_参考样片库')
const cardRoot = path.join(repoRoot, '02_复刻卡片')
const publicImageRoot = path.join(siteRoot, 'public', 'images')
const dataFile = path.join(siteRoot, 'src', 'data', 'library.json')

const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp'])

async function exists(filePath) {
  try {
    await fs.access(filePath)
    return true
  } catch {
    return false
  }
}

function normalizeSlash(value) {
  return value.replaceAll(path.sep, '/')
}

function cleanTitle(fileName) {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[_-]?/, '')
    .replaceAll('_', ' ')
    .trim()
}

function safeImageName(index, originalName) {
  const ext = path.extname(originalName).toLowerCase() || '.png'
  return `${String(index).padStart(3, '0')}${ext}`
}

function extractSection(markdown, heading) {
  const pattern = new RegExp(`(?:^|\\n)## ${heading}\\s*\\n([\\s\\S]*?)(?=\\n## |$)`)
  return markdown.match(pattern)?.[1]?.trim() ?? ''
}

function extractCategory(markdown, fallback) {
  return markdown.match(/主分类[：:]\s*([^\n]+)/)?.[1]?.trim() || fallback
}

function extractTags(markdown, category) {
  const tags = new Set([category])
  const tagSection = extractSection(markdown, '分类标签')

  for (const line of tagSection.split('\n')) {
    const value = line.replace(/^[-*]\s*/, '').trim()
    if (!value) continue

    const [rawKey, content = ''] = value.split(/[：:]/)
    const key = rawKey.trim()
    if (!['主分类', '辅助分类', '景别'].some((allowed) => key.includes(allowed))) continue

    for (const part of content.split(/[、,，/]/)) {
      const tag = part.trim()
      if (tag && tag.length <= 24 && !tag.includes('景别')) tags.add(tag)
    }
  }

  const keywords = [
    '60mm',
    '50mm',
    '35mm',
    '28mm',
    '低机位',
    '逆光',
    '夜景',
    '坐姿',
    '全身',
    '半身',
    '近景',
    '前景',
    '道具',
    '窗边',
    '蓝天',
    '剪影',
    '暖光',
  ]
  for (const keyword of keywords) {
    if (markdown.includes(keyword)) tags.add(keyword)
  }

  return Array.from(tags).filter(Boolean)
}

function extractTableValue(markdown, names) {
  const rows = markdown.split('\n')
  for (const row of rows) {
    const trimmed = row.trim()
    if (!trimmed.startsWith('|')) continue
    const cells = trimmed
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim())
    if (cells.length < 2) continue
    if (names.some((name) => cells[0].includes(name))) return cells[1]
  }
  return undefined
}

function makeSummary(cardMarkdown, analysisMarkdown) {
  const source = `${cardMarkdown}\n${analysisMarkdown}`
  return {
    focalLength: extractTableValue(source, ['焦段']),
    cameraHeight: extractTableValue(source, ['机位']),
    distance: extractTableValue(source, ['距离', '摄影师距离估算']),
    composition: extractTableValue(source, ['构图']),
    action: extractTableValue(source, ['动作']),
    prompt: extractTableValue(source, ['口令']),
    lut: extractTableValue(source, ['LUT', '色彩建议']),
  }
}

async function findImages(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const filePath = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await findImages(filePath)))
    if (entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(filePath)
    }
  }
  return files
}

async function build() {
  await fs.mkdir(publicImageRoot, { recursive: true })

  const images = (await findImages(referenceRoot)).sort((a, b) => a.localeCompare(b, 'zh-CN'))
  const items = []

  for (const [index, imagePath] of images.entries()) {
    const relativeImage = path.relative(referenceRoot, imagePath)
    const category = relativeImage.split(path.sep)[0]
    const baseName = path.basename(imagePath, path.extname(imagePath))
    const analysisPath = path.join(path.dirname(imagePath), `${baseName}.md`)
    const relativeCardPath = path.join(path.dirname(relativeImage), `${baseName}.md`)
    const cardPath = path.join(cardRoot, relativeCardPath)

    const analysisMarkdown = (await exists(analysisPath)) ? await fs.readFile(analysisPath, 'utf8') : ''
    const cardMarkdown = (await exists(cardPath)) ? await fs.readFile(cardPath, 'utf8') : ''
    const finalCategory = extractCategory(analysisMarkdown, category)
    const title = cleanTitle(baseName)
    const id = normalizeSlash(path.join(category, baseName))
    const imageName = safeImageName(index + 1, imagePath)
    const outputImagePath = path.join(publicImageRoot, imageName)

    const imageBytes = await fs.readFile(imagePath)
    await fs.writeFile(outputImagePath, imageBytes)

    const tags = extractTags(`${analysisMarkdown}\n${cardMarkdown}`, finalCategory)
    const summary = makeSummary(cardMarkdown, analysisMarkdown)
    const searchText = [
      title,
      finalCategory,
      tags.join(' '),
      analysisMarkdown,
      cardMarkdown,
      Object.values(summary).filter(Boolean).join(' '),
    ].join('\n')

    items.push({
      id,
      slug: encodeURIComponent(id),
      title,
      category: finalCategory,
      tags,
      image: `images/${imageName}`,
      analysisMarkdown,
      cardMarkdown,
      summary,
      searchText,
    })
  }

  await fs.writeFile(dataFile, `${JSON.stringify(items, null, 2)}\n`, 'utf8')
  console.log(`Built ${items.length} library items.`)
}

build().catch((error) => {
  console.error(error)
  process.exit(1)
})
