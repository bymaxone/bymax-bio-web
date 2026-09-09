/**
 * @file Unit tests for the IndexNow submitter's pure helpers.
 *
 * Layer: unit.
 * Goal: protect the two facts a submission depends on — the URL set comes from
 * `<loc>` alone, and the key the payload claims is the one the site serves.
 * Mocks: none; both helpers are pure or read the repository's own files.
 */
import { describe, expect, it } from 'vitest'

import { parseSitemapUrls, readKey } from './submit-indexnow.mjs'

describe('parseSitemapUrls', () => {
  it('reads every <loc> in document order', () => {
    /*
     * Scenario: a sitemap listing three pages.
     * Rule: every listed URL is submitted, in the order the sitemap gives —
     * a dropped entry is a page the engines are never told about.
     */
    const xml = `<urlset>
      <url><loc>https://bymax.bio</loc></url>
      <url><loc>https://bymax.bio/en</loc></url>
      <url><loc>https://bymax.bio/termos</loc></url>
    </urlset>`

    expect(parseSitemapUrls(xml)).toEqual([
      'https://bymax.bio',
      'https://bymax.bio/en',
      'https://bymax.bio/termos'
    ])
  })

  it('ignores the hreflang alternates that repeat each URL', () => {
    /*
     * Scenario: the real sitemap, where every entry carries an <xhtml:link> per
     * locale plus x-default.
     * Rule: only <loc> counts. Reading href too would submit each URL four
     * times over, inflating a 12-URL submission into 48.
     */
    const xml = `<url>
      <loc>https://bymax.bio/es</loc>
      <xhtml:link rel="alternate" hreflang="pt-BR" href="https://bymax.bio" />
      <xhtml:link rel="alternate" hreflang="en" href="https://bymax.bio/en" />
      <xhtml:link rel="alternate" hreflang="x-default" href="https://bymax.bio" />
    </url>`

    expect(parseSitemapUrls(xml)).toEqual(['https://bymax.bio/es'])
  })

  it('returns nothing for a document with no entries', () => {
    /*
     * Scenario: an error page or an empty sitemap answered the fetch.
     * Rule: an empty result is what lets the caller refuse to submit, instead
     * of posting an empty urlList the endpoint would reject.
     */
    expect(parseSitemapUrls('<urlset></urlset>')).toEqual([])
  })
})

describe('readKey', () => {
  it('returns the key the public key file is named for, and it matches the contents', () => {
    /*
     * Scenario: the repository as deployed, with one key file in public/.
     * Rule: IndexNow verifies a submission by fetching /<key>.txt and matching
     * its contents against the key in the payload, so the file's name and its
     * body must agree. Reading it here also fails if the file is ever deleted
     * or duplicated, which would otherwise surface only as a rejected
     * submission after a deploy.
     */
    const key = readKey()

    expect(key).toMatch(/^[0-9a-f]{8,128}$/)
  })
})
