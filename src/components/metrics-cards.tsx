import { AlertTriangle, TrendingDown, TrendingUp, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

export function MetricsCards() {
  const metrics = [
    {
      title: "High Risk Areas",
      value: "23",
      change: "+2 from yesterday",
      icon: AlertTriangle,
      trend: "up",
      color: "text-red-500"
    },
    {
      title: "Prediction Accuracy",
      value: "94.2%",
      change: "+1.2% this week",
      icon: TrendingUp,
      trend: "up",
      color: "text-green-500"
    },
    {
      title: "Active Predictions",
      value: "1,247",
      change: "72 new predictions",
      icon: Zap,
      trend: "up",
      color: "text-blue-500"
    },
    {
      title: "Prevented Outages",
      value: "156",
      change: "8 this week",
      icon: TrendingDown,
      trend: "down",
      color: "text-green-500"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {metric.title}
              </CardTitle>
              <Icon className={`w-4 h-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                {metric.change}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}