// Merender penanda **tebal** dan *miring* dari naskah §5 tanpa mengubah satu kata pun.
// Dipakai oleh ReadingBlock, QuoteBlock, dan semua tempat naskah ditampilkan.
export function renderRichText(text) {
  const segments = []
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
  let cursor = 0
  let match
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) segments.push(text.slice(cursor, match.index))

    const token = match[0]
    if (token.startsWith('**')) {
      segments.push(<strong key={`b-${key}`}>{token.slice(2, -2)}</strong>)
    } else {
      segments.push(<em key={`i-${key}`}>{token.slice(1, -1)}</em>)
    }
    key += 1
    cursor = match.index + token.length
  }

  if (cursor < text.length) segments.push(text.slice(cursor))
  return segments
}
