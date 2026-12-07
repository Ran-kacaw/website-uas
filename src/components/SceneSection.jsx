import { MediaBackdrop } from './MediaBackdrop'
import { getScrimStrength } from '../data/mediaManifest'

// Kerangka satu scene: latar foto sticky + kolom teks di satu sisi (§10 aturan scene).
// Sisi kolom bergantian mengikuti bab, jadi fokus foto selalu di seberang teks.
export function SceneSection({
  id,
  side = 'left',
  title,
  eyebrow,
  mediaId,
  priority = false,
  headingLevel = 'h2',
  headingClassName = 'heading-display--section',
  children,
  beforeHeading = null,
}) {
  const HeadingTag = headingLevel
  const scrimStrength = getScrimStrength(mediaId)

  return (
    <section
      id={id}
      className="scene"
      data-scene
      data-scene-side={side}
      aria-labelledby={`${id}-title`}
    >
      <div className="scene__sticky">
        <MediaBackdrop mediaId={mediaId} priority={priority} />
        <div
          className={`scene__scrim scene__scrim--${side} ${
            scrimStrength === 'strong' ? 'scene__scrim--strong' : ''
          }`.trim()}
          aria-hidden="true"
        />
        <div className="scene__top-scrim" aria-hidden="true" />
      </div>

      <div className="scene__content">
        <div className={`scene__column scene__column--${side}`}>
          <div className="rule-double" aria-hidden="true">
            <span />
            <span />
          </div>
          {beforeHeading}
          {eyebrow ? <p className="label scene__eyebrow">{eyebrow}</p> : null}
          <HeadingTag
            id={`${id}-title`}
            className={`heading-display ${headingClassName} scene__title`}
          >
            {title}
          </HeadingTag>
          {children}
        </div>
      </div>
    </section>
  )
}
