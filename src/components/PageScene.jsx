import { MediaBackdrop } from './MediaBackdrop'

// Kerangka satu halaman bertumpu latar: media sticky + kolom teks di satu sisi.
// `cards` mengisi lapisan kartu mengambang, `stickers` mengisi lapisan dekoratif.
// Asimetri diatur dari App lewat posisi tiap kartu, bukan dipaksakan di sini.
export function PageScene({
  id,
  number,
  title,
  side = 'left',
  mediaId,
  opening = false,
  lead,
  children,
  cards,
  cardsLayout = 'float',
  stickers,
  after,
  priority = false,
  tone = 'dark',
}) {
  const HeadingTag = opening ? 'h1' : 'h2'
  return (
    <section
      id={id}
      className={`page ${opening ? 'page--opening' : ''}`}
      data-page
      data-page-number={number}
      data-surface={tone}
      aria-labelledby={`${id}-title`}
    >
      <div className="page__sticky">
        <MediaBackdrop mediaId={mediaId} side={side} priority={priority} />
      </div>

      <div className="page__content">
        <div className={`page__column page__column--${side}`}>
          {opening ? null : (
            <div className="rule-double" aria-hidden="true">
              <span />
              <span />
            </div>
          )}

          <HeadingTag
            id={`${id}-title`}
            className={`display ${opening ? 'display--opening' : 'display--page'} page__heading`}
          >
            {title}
          </HeadingTag>

          {lead ? <p className="lede page__lead" style={{ marginTop: 18 }}>{lead}</p> : null}
          {children}
        </div>
      </div>

      {after ? <div className="page__after">{after}</div> : null}
      {cards ? (
        <div
          className={`page__cards ${cardsLayout === 'stack' ? 'page__cards--stack' : ''}`.trim()}
        >
          {cards}
        </div>
      ) : null}
      {stickers}
    </section>
  )
}
