// Kutipan Will Buxton (§5 SECTION 04). Kata-katanya menyala mengikuti scroll,
// dan bagian ini sengaja dikecualikan dari sorot-baca (§8.5).
export function QuoteBlock({ text }) {
  return (
    <blockquote className="quote-block">
      <p className="quote-block__text" data-quote>
        {text}
      </p>
    </blockquote>
  )
}
