/**
 * @file Renders the one inline tag guide prose may carry. Layer: component.
 */

import { Fragment, type ReactNode } from 'react'

/**
 * Renders a guide string whose only markup is `<strong>…</strong>`. The guide
 * guard rejects every other tag, so splitting on the strong tag is enough; the
 * text is never injected as HTML.
 *
 * @param props.text - the catalog string, already validated by `parseGuideContent`.
 * @returns the text with each strong span as a real `<strong>`.
 */
export function Inline({ text }: { text: string }): ReactNode {
  return text
    .split(/(<strong>.*?<\/strong>)/g)
    .map((part, index) =>
      part.startsWith('<strong>') ? (
        <strong key={index}>{part.slice('<strong>'.length, -'</strong>'.length)}</strong>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      )
    )
}
