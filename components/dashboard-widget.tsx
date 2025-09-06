import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface DashboardWidgetProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  accentColor: string
  children?: React.ReactNode
}

export function DashboardWidget({ title, value, subtitle, icon: Icon, accentColor, children }: DashboardWidgetProps) {
  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={`p-2 rounded-lg`} style={{ backgroundColor: `${accentColor}20` }}>
          <Icon className="h-4 w-4" style={{ color: accentColor }} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold mb-1">{value}</div>
        {subtitle && <p className="text-xs text-muted-foreground mb-4">{subtitle}</p>}
        {children}
      </CardContent>
    </Card>
  )
}
