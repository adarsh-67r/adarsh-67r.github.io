import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { SOCIAL } from "@/features/portfolio/data/social-links"

// Imported here rather than through `@/config/site`, which client components
// pull in, to keep the manifest out of client bundles.
import packageJson from "../../package.json"

// Not derived from `SITE_INFO.url`: that follows `NEXT_PUBLIC_APP_URL` and
// would read `localhost` in dev.
const SITE_TITLE = "adarsh-67r.github.io"

const SITE_SUBTITLE = packageJson.description

/** Footer laid out as the title block of a technical drawing. */
export function SiteFooterCad() {
  const githubLink = SOCIAL.github
  // Only profiles that are actually filled in.
  const links = [SOCIAL.x, SOCIAL.github, SOCIAL.linkedin].filter(
    (link) => link.href
  )

  const build = getBuildInfo()
  const stack = getStack()

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 px-4 py-3">
            <span className="text-3xl/none font-medium text-background [-webkit-text-stroke:1px_var(--foreground)] [paint-order:stroke_fill]">
              {SITE_TITLE}
            </span>
            <span className="text-sm text-muted-foreground">
              {SITE_SUBTITLE}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Crafted by">
              <a
                className="link-underline"
                href={githubLink.href}
                target="_blank"
                rel="noopener"
              >
                {githubLink.handle}
              </a>
            </Field>

            <Field label="Build">
              <BuildValue build={build} />
            </Field>

            <Field label="Date">
              <time dateTime={build.date}>{build.date}</time>
            </Field>

            <Field label="Deployed on">GitHub Pages</Field>

            <Field label="Source code">
              <a
                className="link-underline"
                href={SOURCE_CODE_GITHUB_URL}
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
            </Field>

            <Field label="License">
              <a
                className="link-underline"
                href={LICENSE.url}
                target="_blank"
                rel="noopener"
              >
                {LICENSE.name}
              </a>
            </Field>

            <Field label="Typeface">
              <a
                className="link-underline"
                href="https://vercel.com/font"
                target="_blank"
                rel="noopener"
              >
                Geist
              </a>
            </Field>

            <Field label="For agents">
              <a
                className="link-underline"
                href="/llms.txt"
                target="_blank"
                rel="noopener"
              >
                llms.txt
              </a>
            </Field>

            <Field className="col-span-2" label="Stack">
              <ul className="flex flex-col gap-1">
                {stack.map((dependency) => (
                  <li key={dependency}>{dependency}</li>
                ))}
              </ul>
            </Field>

            <Field className="col-span-2" label="Links">
              <ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <li key={link.title}>
                    <a
                      className="link-underline"
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Field>
          </dl>
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">local</span>
  }

  return build.commitUrl ? (
    <a
      className="link-underline"
      href={build.commitUrl}
      target="_blank"
      rel="noopener"
    >
      {build.commitShortSha}
    </a>
  ) : (
    build.commitShortSha
  )
}

function Field({
  className,
  label,
  children,
}: {
  className?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className
      )}
    >
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  )
}
