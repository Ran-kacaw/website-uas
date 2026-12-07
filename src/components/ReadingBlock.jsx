import { renderRichText } from '../lib/renderRichText'

// Satu paragraf naskah. Dengan focus=true paragraf ikut sorot-baca (§7).
// Paragraf pembuka di Hero sengaja focus=false: layar pertama tidak boleh dibuka
// dengan teks yang sudah diredupkan sebelum pengunjung mulai membaca.
export function ReadingBlock({ text, as: Tag = 'p', className = '', focus = true }) {
  return (
    <Tag
      className={`body-text ${className}`.trim()}
      {...(focus ? { 'data-reading-block': '' } : {})}
    >
      {renderRichText(text)}
    </Tag>
  )
}
