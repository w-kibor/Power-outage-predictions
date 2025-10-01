import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { MapPin, Clock, TrendingUp } from "lucide-react"

export function PredictionTable() {
  const predictions = [
    {
      id: "PD-001",
      location: "Grid Sector A-12",
      riskScore: 92,
      timeToOutage: "2.5 hours",
      confidence: 94,
      cause: "Weather",
      status: "critical"
    },
    {
      id: "PD-002", 
      location: "Substation B-7",
      riskScore: 78,
      timeToOutage: "6 hours",
      confidence: 87,
      cause: "Equipment",
      status: "high"
    },
    {
      id: "PD-003",
      location: "Distribution C-3",
      riskScore: 65,
      timeToOutage: "12 hours",
      confidence: 82,
      cause: "Load",
      status: "medium"
    },
    {
      id: "PD-004",
      location: "Grid Sector D-8",
      riskScore: 89,
      timeToOutage: "4 hours",
      confidence: 91,
      cause: "Weather",
      status: "critical"
    },
    {
      id: "PD-005",
      location: "Transformer E-15",
      riskScore: 56,
      timeToOutage: "24 hours",
      confidence: 76,
      cause: "Aging",
      status: "medium"
    },
    {
      id: "PD-006",
      location: "Feeder F-22",
      riskScore: 43,
      timeToOutage: "48 hours",
      confidence: 68,
      cause: "Maintenance",
      status: "low"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "high":
        return <Badge className="bg-orange-500 hover:bg-orange-600">High</Badge>
      case "medium":
        return <Badge variant="secondary">Medium</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-red-600"
    if (score >= 60) return "text-orange-600"
    if (score >= 40) return "text-yellow-600"
    return "text-green-600"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Detailed Predictions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Risk Score</TableHead>
              <TableHead>Time to Outage</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>Cause</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {predictions.map((prediction) => (
              <TableRow key={prediction.id}>
                <TableCell className="text-sm text-muted-foreground">
                  {prediction.id}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    {prediction.location}
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`${getRiskColor(prediction.riskScore)}`}>
                    {prediction.riskScore}%
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    {prediction.timeToOutage}
                  </div>
                </TableCell>
                <TableCell>{prediction.confidence}%</TableCell>
                <TableCell>
                  <Badge variant="outline">{prediction.cause}</Badge>
                </TableCell>
                <TableCell>
                  {getStatusBadge(prediction.status)}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                    <Button size="sm" variant="outline">
                      Act
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}