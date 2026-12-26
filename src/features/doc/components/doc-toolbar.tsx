import type { Route } from "next"
import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Doc } from "@/features/doc/types/document"

import { DocKeyboardShortcuts } from "./doc-keyboard-shortcuts"

export function DocToolbar({
  previous,
  next,
  children,
}: {
  previous: Pick<Doc, "slug"> | null
  next: Pick<Doc, "slug"> | null
  children: React.ReactNode
}) {
  const previousHref = previous ? (`/blog/${previous.slug}` as Route) : null
  const nextHref = next ? (`/blog/${next.slug}` as Route) : null

  return (
    <div className="flex items-center justify-between p-2 pl-4">
      <DocKeyboardShortcuts previous={previousHref} next={nextHref} />

      <Button
        className="h-7 gap-2 border-none px-0 tracking-wider text-muted-foreground hover:text-foreground hover:no-underline"
        variant="link"
        size="sm"
        nativeButton={false}
        render={
          <Link href="/blog">
            <ArrowLeftIcon strokeWidth={1.75} />
            Blog
          </Link>
        }
      />

      <div className="flex items-center gap-2">
        {children}

        {previousHref && (
          <DocNavigationButton
            href={previousHref}
            label="Previous post"
            icon={ArrowLeftIcon}
          />
        )}

        {nextHref && (
          <DocNavigationButton
            href={nextHref}
            label="Next post"
            icon={ArrowRightIcon}
          />
        )}
      </div>
    </div>
  )
}

function DocNavigationButton({
  href,
  label,
  icon: Icon,
}: {
  href: Route
  label: string
  icon: typeof ArrowLeftIcon
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="size-7 border-none"
            variant="secondary"
            size="icon-sm"
            nativeButton={false}
            render={
              <Link href={href} aria-label={label}>
                <Icon strokeWidth={1.75} />
              </Link>
            }
          />
        }
      />
      <TooltipContent className="pr-2 pl-3">
        <div className="flex items-center gap-3">
          {label}
          <Kbd>
            <Icon />
          </Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
