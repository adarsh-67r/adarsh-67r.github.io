"use client"

import { useCallback, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

const ROWS = [
  ".XXX. ....X ..... .... ..... X....",
  "X...X ....X ..... .... ..... X....",
  "X...X .XXXX .XXX. X.XX .XXXX XXXX.",
  "X...X X...X ....X XX.. X.... X...X",
  "XXXXX X...X .XXXX X... .XXX. X...X",
  "X...X X...X X...X X... ....X X...X",
  "X...X X...X X...X X... ....X X...X",
  "X...X .XXXX .XXXX X... XXXX. X...X",
]

const CELL = 32
const VIEWBOX_WIDTH = ROWS[0].length * CELL
const VIEWBOX_HEIGHT = ROWS.length * CELL

const isFilled = (x: number, y: number) => ROWS[y]?.[x] === "X"

const cells = ROWS.flatMap((row, y) =>
  [...row].flatMap((_, x) => (isFilled(x, y) ? [{ x, y }] : []))
)

const GLYPHS_PATH = cells
  .map(({ x, y }) => `M${x * CELL} ${y * CELL}h${CELL}v${CELL}h-${CELL}z`)
  .join("")

// Only edges facing an empty cell, so strokes have no inner seams.
const OUTLINE_PATH = cells
  .flatMap(({ x, y }) => {
    const left = x * CELL
    const top = y * CELL
    return [
      isFilled(x, y - 1) ? "" : `M${left} ${top}h${CELL}`,
      isFilled(x, y + 1) ? "" : `M${left} ${top + CELL}h${CELL}`,
      isFilled(x - 1, y) ? "" : `M${left} ${top}v${CELL}`,
      isFilled(x + 1, y) ? "" : `M${left + CELL} ${top}v${CELL}`,
    ]
  })
  .join("")

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <>
      <div className="screen-line-top screen-line-bottom after:z-1 after:bg-foreground/15">
        <div
          className="pt-12"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex w-full justify-center">
            <svg
              className="container size-full"
              viewBox={`-1 -1 ${VIEWBOX_WIDTH + 2} ${VIEWBOX_HEIGHT + 2}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path d={GLYPHS_PATH} fill="url(#logotype-hatch)" />
              {/* Clears the hatch under the translucent outline. */}
              <path
                d={OUTLINE_PATH}
                className="stroke-background"
                strokeWidth="2"
              />
              <path d={GLYPHS_PATH} fill="url(#logotype-gradient)" />
              <path
                d={OUTLINE_PATH}
                className="stroke-foreground/15"
                strokeWidth="2"
              />
              <defs>
                <pattern
                  id="logotype-hatch"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path className="stroke-line" d="M-1 1l2-2M0 8l8-8M7 9l2-2" />
                </pattern>
                <motion.linearGradient
                  id="logotype-gradient"
                  x1={gradientX1}
                  y1="0"
                  x2={VIEWBOX_WIDTH / 2}
                  // Past the baseline, so letters stay outlines until hovered
                  y2={VIEWBOX_HEIGHT * 1.6}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop
                    offset="0.625"
                    stopColor="var(--foreground)"
                    stopOpacity="0"
                  />
                  <stop offset="1" stopColor="var(--foreground)" />
                </motion.linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      <LogotypeWidthDimension />
    </>
  )
}

function LogotypeWidthDimension() {
  const [width, setWidth] = useState(VIEWBOX_WIDTH)

  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.borderBoxSize[0].inlineSize))
    })
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <Dimension ref={measureRef} className="relative container mx-auto h-8">
      <DimensionExtensionLine className="top-1 bottom-0 left-0" />
      <DimensionExtensionLine className="top-1 right-0 bottom-0" />
      <DimensionLine className="absolute inset-x-0 bottom-0">
        {width}
      </DimensionLine>
    </Dimension>
  )
}
