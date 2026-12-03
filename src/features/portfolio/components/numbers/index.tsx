import { formatCompactNumber, formatNumber } from "@/utils/format"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Panel } from "@/features/portfolio/components/panel"
import { getGitHubStars } from "@/features/portfolio/data/numbers"

export async function Numbers() {
  const githubStars = await getGitHubStars()
  if (githubStars === null) return null

  return (
    <Panel id="numbers">
      <h2 className="sr-only">Numbers</h2>
      <dl className="grid gap-4 p-4">
        <Stat label="GitHub stars" value={githubStars} />
      </dl>
    </Panel>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline gap-2">
      {/* Leader is a pseudo-element: a `dl` group may only hold `dt` and `dd`. */}
      <dt className="flex flex-1 items-baseline gap-2 text-sm/4 after:flex-1 after:translate-y-0.75 after:border-b after:border-dashed after:border-line">
        {label}
      </dt>
      <dd className="text-sm/4 font-medium tabular-nums">
        <Tooltip>
          <TooltipTrigger render={<data value={value} tabIndex={0} />}>
            {formatCompactNumber(value)}
          </TooltipTrigger>
          <TooltipContent className="tabular-nums">
            {formatNumber(value)}
          </TooltipContent>
        </Tooltip>
      </dd>
    </div>
  )
}
