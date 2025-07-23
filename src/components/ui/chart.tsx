
"use client"

import * as React from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  Rectangle,
  Scatter,
  ScatterChart,
  Sector,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  type ChartConfig,
  type ChartContainerProps,
  ChartContainer,
} from "@/components/ui/chart-primitives"
import {
  ChartTooltip,
  ChartTooltipContent,
  type ChartTooltipProps,
} from "@/components/ui/tooltip"
import { ChartLegend, ChartLegendContent } from "@/components/ui/legend"

const Chart = ChartContainer

export {
  Chart,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  // Recharts
  // TODO: Add any other recharts exports you need here
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  Rectangle,
  RechartsTooltip,
  Scatter,
  ScatterChart,
  Sector,
  XAxis,
  YAxis,
}
export type { ChartConfig, ChartContainerProps, ChartTooltipProps }

    