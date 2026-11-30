import { deflateSync, inflateSync, strFromU8, strToU8 } from 'fflate'

/**
 * A guest's save as text (`PS1.` and the deflated JSON in base64url), so a
 * player without an account carries their progress to another device by
 * copying it or as a file. Decoding only checks it's a save-shaped object:
 * `parseSaveData` (`game/meta.ts`) fills in and migrates the rest on load.
 */
const PREFIX = 'PS1.'

const toBase64Url = (bytes: Uint8Array) => {
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (text: string) => {
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/'))
  const bytes = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i)
  return bytes
}

/** The code for a stored save (its raw JSON). */
export const encodeSaveCode = (json: string) => PREFIX + toBase64Url(deflateSync(strToU8(json), { level: 9 }))

/** The save JSON a code holds, or null for anything that isn't one (spaces and line breaks pasted along are fine). */
export const decodeSaveCode = (code: string): string | null => {
  const text = code.replace(/\s+/g, '')
  if (!text.startsWith(PREFIX)) return null
  try {
    const json = strFromU8(inflateSync(fromBase64Url(text.slice(PREFIX.length))))
    const data: unknown = JSON.parse(json)
    return typeof data === 'object' && data !== null && !Array.isArray(data) ? json : null
  } catch {
    return null
  }
}
