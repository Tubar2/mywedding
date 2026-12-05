import sharp from 'sharp'
import { readdirSync, statSync, unlinkSync, writeFileSync } from 'fs'
import { join, extname, basename } from 'path'

const ORIGEM = new URL('../iCasei/fotos/', import.meta.url).pathname
const DESTINO = new URL('../src/assets/images/fotos/', import.meta.url).pathname
const MANIFESTO = new URL('../src/data/fotos-prewedding.json', import.meta.url).pathname

const EXTENSOES_VALIDAS = ['.jpg', '.jpeg', '.png', '.heic', '.webp']

const THUMB = { width: 700, quality: 78 }
const FULL = { width: 1920, quality: 82 }

function listarOrigens() {
  return readdirSync(ORIGEM)
    .filter((nome) => EXTENSOES_VALIDAS.includes(extname(nome).toLowerCase()))
    .sort()
}

function nomeBase(nomeArquivo) {
  return basename(nomeArquivo, extname(nomeArquivo))
}

async function processar(nomeArquivo) {
  const origem = join(ORIGEM, nomeArquivo)
  const base = nomeBase(nomeArquivo)

  const destinoThumb = join(DESTINO, `${base}-thumb.webp`)
  const destinoFull = join(DESTINO, `${base}-full.webp`)

  await sharp(origem)
    .resize({ width: THUMB.width })
    .webp({ quality: THUMB.quality })
    .toFile(destinoThumb)

  await sharp(origem)
    .resize({ width: FULL.width, withoutEnlargement: true })
    .webp({ quality: FULL.quality })
    .toFile(destinoFull)

  return [destinoThumb, destinoFull]
}

function removerOrfaos(basesValidas) {
  const existentes = readdirSync(DESTINO).filter((nome) => nome.endsWith('.webp'))

  for (const nome of existentes) {
    const base = nome.replace(/-thumb\.webp$|-full\.webp$/, '')
    if (!basesValidas.has(base)) {
      unlinkSync(join(DESTINO, nome))
      console.log(`Removido órfão: ${nome}`)
    }
  }
}

// Lista as fotos (na ordem) com largura/altura de cada uma, para a galeria
// montar as linhas sem a página "pular" enquanto as imagens carregam.
async function gerarManifesto() {
  const thumbs = readdirSync(DESTINO)
    .filter((nome) => nome.endsWith('-thumb.webp'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

  const fotos = []
  for (const nome of thumbs) {
    const { width, height } = await sharp(join(DESTINO, nome)).metadata()
    fotos.push({ base: nome.replace('-thumb.webp', ''), width, height })
  }

  writeFileSync(MANIFESTO, JSON.stringify(fotos, null, 2) + '\n')
  console.log(`Manifesto com ${fotos.length} fotos salvo em ${MANIFESTO}`)
}

async function main() {
  if (process.argv.includes('--so-manifesto')) {
    await gerarManifesto()
    return
  }

  const origens = listarOrigens()

  if (origens.length === 0) {
    console.log(`Nenhuma foto encontrada em ${ORIGEM}`)
    console.log('Coloque as fotos originais lá e rode este script de novo.')
    return
  }

  const basesValidas = new Set(origens.map(nomeBase))
  removerOrfaos(basesValidas)

  let totalBytes = 0
  const gerados = []

  for (const nomeArquivo of origens) {
    const arquivos = await processar(nomeArquivo)
    for (const arquivo of arquivos) {
      totalBytes += statSync(arquivo).size
      gerados.push(arquivo)
    }
    console.log(`✓ ${nomeArquivo}`)
  }

  console.log(`\n${origens.length} fotos processadas, ${gerados.length} arquivos gerados.`)
  console.log(`Tamanho total: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`)

  await gerarManifesto()
}

main()
