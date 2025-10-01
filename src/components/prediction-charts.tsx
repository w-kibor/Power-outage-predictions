import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

export function PredictionCharts() {
  // Mock data for prediction timeline - memoized to prevent re-renders
  const timelineData = useMemo(() => [
    { time: '00:00', risk: 20, predictions: 15 },
    { time: '04:00', risk: 35, predictions: 28 },
    { time: '08:00', risk: 65, predictions: 52 },
    { time: '12:00', risk: 80, predictions: 68 },
    { time: '16:00', risk: 95, predictions: 89 },
    { time: '20:00', risk: 75, predictions: 61 },
    { time: '24:00', risk: 40, predictions: 32 }
  ], [])

  // Mock data for regional risk
  const regionalData = useMemo(() => [
    { region: 'North', high: 12, medium: 25, low: 63 },
    { region: 'South', high: 8, medium: 18, low: 74 },
    { region: 'East', high: 15, medium: 32, low: 53 },
    { region: 'West', high: 6, medium: 22, low: 72 },
    { region: 'Central', high: 11, medium: 28, low: 61 }
  ], [])

  // Mock data for outage causes
  const causesData = useMemo(() => [
    { name: 'Weather', value: 45 },
    { name: 'Equipment Failure', value: 30 },
    { name: 'Human Error', value: 15 },
    { name: 'Cyber Attack', value: 5 },
    { name: 'Other', value: 5 }
  ], [])

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff88']

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Prediction Timeline */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>24-Hour Prediction Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="risk" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="Risk Score"
              />
              <Line 
                type="monotone" 
                dataKey="predictions" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Active Predictions"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Regional Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Risk Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="high" stackId="a" fill="#ef4444" name="High Risk" />
              <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium Risk" />
              <Bar dataKey="low" stackId="a" fill="#10b981" name="Low Risk" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Outage Causes */}
      <Card>
        <CardHeader>
          <CardTitle>Predicted Outage Causes</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={causesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {causesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}