import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { nagi } from "@/lib/nagi"
import { getBlogPosts, getDocBySlug } from "@/features/doc/data/documents"

// Rendered at build time to `/blog/<slug>/og.png`. A route with a `.png` name
// (not `opengraph-image`) so GitHub Pages serves it as image/png.
export const dynamic = "force-static"

const size = { width: 1200, height: 630 }

export async function generateStaticParams() {
  return getBlogPosts().map((doc) => ({ slug: doc.slug }))
}

const geistSemiBold = readFileSync(
  join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")
)
const geistMonoRegular = readFileSync(
  join(process.cwd(), "src/assets/fonts/GeistMono-Regular.ttf")
)

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const doc = getDocBySlug(slug)
  const title = doc?.metadata.title ?? "Blog"
  const description = doc?.metadata.description ?? ""

  return new ImageResponse(
    <div tw={`flex h-full w-full bg-[${nagi.umi}] text-[${nagi.yuki}]`}>
      <div
        tw={`absolute inset-y-0 left-12 flex w-px border border-[${nagi.iwa}]`}
      />
      <div
        tw={`absolute inset-y-0 right-12 flex w-px border border-[${nagi.iwa}]`}
      />
      <div
        tw={`absolute inset-x-0 top-12 flex h-px border border-[${nagi.iwa}]`}
      />
      <div
        tw={`absolute inset-x-0 bottom-12 flex h-px border border-[${nagi.iwa}]`}
      />

      <div
        tw={`absolute top-18 left-18 flex text-[${nagi.hai}]`}
        style={{ fontFamily: "GeistMono", fontSize: 28 }}
      >
        adarsh-67.is-a.dev
      </div>

      <div
        tw={`absolute inset-x-0 top-40 bottom-24 flex flex-col justify-end border-t-2 border-[${nagi.iwa}]`}
      >
        <div
          tw={`border-t-2 border-b-2 border-[${nagi.iwa}] px-18`}
          style={{
            fontFamily: "GeistSans",
            fontWeight: 600,
            fontSize: 64,
            lineHeight: 1,
            textWrap: "balance",
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </div>

        {description && (
          <div
            tw={`border-b-2 border-[${nagi.iwa}] px-18 py-8 text-[${nagi.hai}]`}
            style={{
              fontFamily: "GeistMono",
              fontSize: 32,
              lineHeight: 1.25,
              textWrap: "balance",
            }}
          >
            {description}
          </div>
        )}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "GeistSans", data: geistSemiBold, weight: 600 },
        { name: "GeistMono", data: geistMonoRegular, weight: 400 },
      ],
    }
  )
}
