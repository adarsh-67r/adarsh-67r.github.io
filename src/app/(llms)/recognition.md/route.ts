import { markdownResponse } from "@/lib/markdown-response"
import { RECOGNITION_BY_DATE } from "@/features/portfolio/data/recognition"
import type {
  AwardRecognition,
  CredentialRecognition,
} from "@/features/portfolio/types/recognition"

// Grouped by kind rather than one mixed list, so agents can answer
// "which certifications" without filtering; pinning is a home page concern.
const awards = RECOGNITION_BY_DATE.flatMap((entry) =>
  entry.kind === "award" ? [entry] : []
)
const certifications = RECOGNITION_BY_DATE.flatMap((entry) =>
  entry.kind === "certificate" ? [entry] : []
)
const intellectualProperty = RECOGNITION_BY_DATE.flatMap((entry) =>
  entry.kind === "trademark" || entry.kind === "copyright" ? [entry] : []
)

function formatAward({ award, date }: AwardRecognition) {
  const meta = [
    `Prize: ${award.prize}`,
    `Date: ${date}`,
    `Context: ${award.grade}`,
    award.referenceLink && `[Reference](${award.referenceLink})`,
  ]
    .filter(Boolean)
    .join(" | ")
  const description = award.description ? `\n\n${award.description.trim()}` : ""

  return `### ${award.title}\n\n${meta}${description}`
}

function formatCredential({ credential, date }: CredentialRecognition) {
  return `- [${credential.title}](${credential.credentialURL}): issued by ${credential.issuer} on ${date}`
}

function formatGroup(title: string, items: string[], separator: string) {
  return items.length > 0
    ? `\n## ${title} (${items.length})\n\n${items.join(separator)}\n`
    : ""
}

const content = `# Recognition

> Awards and certifications. Newest first within each group.
${formatGroup("Awards", awards.map(formatAward), "\n\n")}${formatGroup("Certifications", certifications.map(formatCredential), "\n")}${formatGroup("Intellectual property", intellectualProperty.map(formatCredential), "\n")}`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content)
}
