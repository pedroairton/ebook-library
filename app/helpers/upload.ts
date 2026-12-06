import { readFile } from 'node:fs/promises'
import drive from '@adonisjs/drive/services/main'

type UploadedFile = {
  tmpPath?: string | null
  extname?: string | null
  clientName: string
}

/**
 * Gera um nome de arquivo único para evitar colisões/sobrescrita.
 */
function buildFileName(file: UploadedFile): string {
  const ext = file.extname || file.clientName.split('.').pop() || 'bin'
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  return `${unique}.${ext}`
}

/**
 * Salva o arquivo no disk padrão do Drive dentro da pasta informada
 * e retorna o caminho relativo completo (ex.: "authors/173248-abc.jpg").
 */
export async function storeUpload(file: UploadedFile, folder: string): Promise<string> {
  if (!file.tmpPath) {
    throw new Error('O arquivo enviado não possui um caminho temporário válido.')
  }

  const key = `${folder}/${buildFileName(file)}`
  const contents = await readFile(file.tmpPath)
  await drive.use().put(key, contents)

  return key
}
