import { describe, expect, it } from "vitest"

import { getBlogPosts } from "@/features/doc/data/documents"

import { getDocJsonLd } from "./doc-json-ld"
import { getDocPageInfo } from "./doc-metadata"

const [post] = getBlogPosts()
const withMetadata = (metadata: Partial<typeof post.metadata>) => ({
  ...post,
  metadata: { ...post.metadata, ...metadata },
})

describe("doc page metadata", () => {
  it("falls back to the generated og.png and the created date", () => {
    const doc = withMetadata({ image: undefined, updatedAt: undefined })
    const info = getDocPageInfo(doc)

    expect(info.image).toBe(`/blog/${post.slug}/og.png`)
    expect(info.modified).toBe(info.published)
    expect(getDocJsonLd(doc).page).toMatchObject({
      image: expect.stringMatching(/^https:\/\/.+\/og\.png$/),
    })
  })

  it("keeps a custom absolute image", () => {
    const image = "https://example.com/cover.png"
    expect(getDocJsonLd(withMetadata({ image })).page).toMatchObject({ image })
  })
})
