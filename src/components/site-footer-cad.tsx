import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { SOCIAL } from "@/features/portfolio/data/social-links"

// Keep package.json out of client bundles that import @/config/site.
import packageJson from "../../package.json"

// Show the production domain even in local and preview builds.
const SITE_TITLE = "adarsh-67.is-a.dev"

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
      <div className="mx-auto border-x border-x-line md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="font-medium">{SITE_TITLE}</span>
            <span className="text-muted-foreground">{SITE_SUBTITLE}</span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Crafted by">
              <FooterLink href={githubLink.href}>
                {githubLink.handle}
              </FooterLink>
            </Field>

            <Field label="Build">
              <BuildValue build={build} />
            </Field>

            <Field label="Build date">
              <time dateTime={build.date}>{build.date}</time>
            </Field>

            <Field label="Deployed on">GitHub Pages</Field>

            <Field label="Source code">
              <FooterLink href={SOURCE_CODE_GITHUB_URL}>GitHub</FooterLink>
            </Field>

            <Field label="License">
              <FooterLink href={LICENSE.url}>{LICENSE.name}</FooterLink>
            </Field>

            <Field label="Typeface">
              <FooterLink href="https://vercel.com/font">Geist</FooterLink>
            </Field>

            <Field label="For agents">
              <FooterLink href="/llms.txt">llms.txt</FooterLink>
            </Field>

            <Field className="col-span-2" label="Stack">
              <ul className="flex flex-col gap-1">
                {stack.map((dependency) => (
                  <li key={dependency}>{dependency}</li>
                ))}
              </ul>
            </Field>

            <Field className="col-span-2" label="Social">
              <ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <li key={link.title}>
                    <FooterLink href={link.href}>{link.title}</FooterLink>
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

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className="link-underline" href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">local</span>
  }

  return build.commitUrl ? (
    <FooterLink href={build.commitUrl}>{build.commitShortSha}</FooterLink>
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
