'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Heart, 
  Moon, 
  Activity,
  Smartphone,
  Utensils,
  Brain,
  TrendingUp,
  Calendar,
  Target
} from 'lucide-react'

interface LifestyleLog {
  id: string
  date: string
  sleep: number
  workout: number
  screenTime: number
  meals: number
  stress: number
  score: number
  createdAt: string
}

export default function LifestylePage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [todayLog, setTodayLog] = useState<LifestyleLog | null>(null)
  const [weeklyLogs, setWeeklyLogs] = useState<LifestyleLog[]>([])
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    sleep: '',
    workout: '',
    screenTime: '',
    meals: '',
    stress: ''
  })

  useEffect(() => {
    fetchUserData()
    fetchLifestyleData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/user/profile')
      if (response.ok) {
        const userData = await response.json()
        setUser(userData.user)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLifestyleData = async () => {
    try {
      const response = await fetch('/api/lifestyle')
      if (response.ok) {
        const data = await response.json()
        setTodayLog(data.todayLog)
        setWeeklyLogs(data.weeklyLogs)
        
        if (data.todayLog) {
          setFormData({
            sleep: data.todayLog.sleep.toString(),
            workout: data.todayLog.workout.toString(),
            screenTime: data.todayLog.screenTime.toString(),
            meals: data.todayLog.meals.toString(),
            stress: data.todayLog.stress.toString()
          })
        }
      }
    } catch (error) {
      console.error('Error fetching lifestyle data:', error)
    }
  }

  const calculateLifestyleScore = (data: typeof formData) => {
    let score = 0
    
    // Sleep score (0-25 points)
    const sleep = parseFloat(data.sleep) || 0
    if (sleep >= 7 && sleep <= 9) score += 25
    else if (sleep >= 6 && sleep < 7) score += 20
    else if (sleep >= 9 && sleep <= 10) score += 20
    else if (sleep > 0) score += 10

    // Workout score (0-25 points)
    const workout = parseFloat(data.workout) || 0
    if (workout >= 30) score += 25
    else if (workout >= 20) score += 20
    else if (workout >= 10) score += 15
    else if (workout > 0) score += 10

    // Screen time score (0-25 points) - lower is better
    const screenTime = parseFloat(data.screenTime) || 0
    if (screenTime <= 2) score += 25
    else if (screenTime <= 4) score += 20
    else if (screenTime <= 6) score += 15
    else if (screenTime <= 8) score += 10
    else if (screenTime > 0) score += 5

    // Meals score (0-15 points)
    const meals = parseInt(data.meals) || 0
    if (meals >= 4 && meals <= 6) score += 15
    else if (meals === 3) score += 12
    else if (meals >= 2) score += 8
    else if (meals > 0) score += 5

    // Stress score (0-10 points) - lower is better
    const stress = parseInt(data.stress) || 0
    if (stress <= 3) score += 10
    else if (stress <= 5) score += 8
    else if (stress <= 7) score += 5
    else if (stress <= 10) score += 2

    return Math.round(score)
  }

  const saveLifestyleData = async () => {
    if (!formData.sleep || !formData.workout || !formData.screenTime || !formData.meals || !formData.stress) {
      alert('Mohon lengkapi semua data')
      return
    }

    setSaving(true)

    try {
      const score = calculateLifestyleScore(formData)
      
      const response = await fetch('/api/lifestyle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sleep: parseFloat(formData.sleep),
          workout: parseFloat(formData.workout),
          screenTime: parseFloat(formData.screenTime),
          meals: parseInt(formData.meals),
          stress: parseInt(formData.stress),
          score
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setTodayLog(data.lifestyleLog)
        fetchLifestyleData() // Refresh data
      }
    } catch (error) {
      console.error('Error saving lifestyle data:', error)
    } finally {
      setSaving(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    if (score >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { text: 'Excellent', variant: 'default' as const }
    if (score >= 60) return { text: 'Good', variant: 'secondary' as const }
    if (score >= 40) return { text: 'Fair', variant: 'outline' as const }
    return { text: 'Poor', variant: 'destructive' as const }
  }

  const getWeeklyAverage = () => {
    if (weeklyLogs.length === 0) return 0
    const total = weeklyLogs.reduce((sum, log) => sum + log.score, 0)
    return Math.round(total / weeklyLogs.length)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const weeklyAverage = getWeeklyAverage()
  const todayScore = todayLog?.score || calculateLifestyleScore(formData)
  const scoreBadge = getScoreBadge(todayScore)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Dashboard</span>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">Lifestyle Tracker</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Score Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Score Hari Ini</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getScoreColor(todayScore)}`}>
                {todayScore}%
              </div>
              <Badge variant={scoreBadge.variant} className="mt-2">
                {scoreBadge.text}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Mingguan</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getScoreColor(weeklyAverage)}`}>
                {weeklyAverage}%
              </div>
              <Progress value={weeklyAverage} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Target Harian</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">80%</div>
              <p className="text-xs text-muted-foreground">minimal untuk hidup sehat</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle>Input Data Harian</CardTitle>
              <CardDescription>
                Track aktivitas dan kesehatan Anda hari ini
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sleep">Jam Tidur</Label>
                  <Input
                    id="sleep"
                    type="number"
                    step="0.5"
                    placeholder="7.5"
                    value={formData.sleep}
                    onChange={(e) => setFormData(prev => ({ ...prev, sleep: e.target.value }))}
                  />
                  <p className="text-xs text-gray-500 mt-1">Ideal: 7-9 jam</p>
                </div>

                <div>
                  <Label htmlFor="workout">Olahraga (menit)</Label>
                  <Input
                    id="workout"
                    type="number"
                    placeholder="30"
                    value={formData.workout}
                    onChange={(e) => setFormData(prev => ({ ...prev, workout: e.target.value }))}
                  />
                  <p className="text-xs text-gray-500 mt-1">Ideal: 30+ menit</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="screenTime">Screen Time (jam)</Label>
                  <Input
                    id="screenTime"
                    type="number"
                    step="0.5"
                    placeholder="3"
                    value={formData.screenTime}
                    onChange={(e) => setFormData(prev => ({ ...prev, screenTime: e.target.value }))}
                  />
                  <p className="text-xs text-gray-500 mt-1">Ideal: &lt; 4 jam</p>
                </div>

                <div>
                  <Label htmlFor="meals">Jumlah Makan</Label>
                  <Input
                    id="meals"
                    type="number"
                    placeholder="4"
                    value={formData.meals}
                    onChange={(e) => setFormData(prev => ({ ...prev, meals: e.target.value }))}
                  />
                  <p className="text-xs text-gray-500 mt-1">Ideal: 4-6x</p>
                </div>
              </div>

              <div>
                <Label htmlFor="stress">Tingkat Stres (1-10)</Label>
                <Select value={formData.stress} onValueChange={(value) => setFormData(prev => ({ ...prev, stress: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tingkat stres" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Sangat Rileks</SelectItem>
                    <SelectItem value="2">2 - Rileks</SelectItem>
                    <SelectItem value="3">3 - Cukup Rileks</SelectItem>
                    <SelectItem value="4">4 - Sedikit Stres</SelectItem>
                    <SelectItem value="5">5 - Normal</SelectItem>
                    <SelectItem value="6">6 - Sedikit Stres</SelectItem>
                    <SelectItem value="7">7 - Stres Sedang</SelectItem>
                    <SelectItem value="8">8 - Cukup Stres</SelectItem>
                    <SelectItem value="9">9 - Sangat Stres</SelectItem>
                    <SelectItem value="10">10 - Sangat Stres</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-1">Ideal: 1-3</p>
              </div>

              <Button
                onClick={saveLifestyleData}
                disabled={saving}
                className="w-full bg-orange-500 hover:bg-orange-600"
              >
                {saving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  'Simpan Data'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Today's Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Detail Score Hari Ini</CardTitle>
              <CardDescription>
                Pemecahan skor berdasarkan kategori
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Moon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">Tidur</span>
                      <span className="text-sm text-gray-600">{formData.sleep || 0} jam</span>
                    </div>
                    <Progress value={formData.sleep ? Math.min((parseFloat(formData.sleep) / 9) * 100, 100) : 0} />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">Olahraga</span>
                      <span className="text-sm text-gray-600">{formData.workout || 0} menit</span>
                    </div>
                    <Progress value={formData.workout ? Math.min((parseFloat(formData.workout) / 30) * 100, 100) : 0} />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Utensils className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">Makan</span>
                      <span className="text-sm text-gray-600">{formData.meals || 0}x</span>
                    </div>
                    <Progress value={formData.meals ? Math.min((parseInt(formData.meals) / 5) * 100, 100) : 0} />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">Screen Time</span>
                      <span className="text-sm text-gray-600">{formData.screenTime || 0} jam</span>
                    </div>
                    <Progress value={formData.screenTime ? Math.max(0, 100 - (parseFloat(formData.screenTime) / 8) * 100) : 0} />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">Stres</span>
                      <span className="text-sm text-gray-600">Level {formData.stress || 0}</span>
                    </div>
                    <Progress value={formData.stress ? Math.max(0, 100 - (parseInt(formData.stress) / 10) * 100) : 0} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Trend */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Trend Mingguan</CardTitle>
            <CardDescription>
              Perkembangan lifestyle score Anda 7 hari terakhir
            </CardDescription>
          </CardHeader>
          <CardContent>
            {weeklyLogs.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Belum Ada Data Mingguan
                </h3>
                <p className="text-gray-600">
                  Input data harian untuk melihat trend mingguan Anda.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {weeklyLogs.map((log, index) => (
                  <div key={log.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">
                          {new Date(log.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'short'
                          })}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${getScoreColor(log.score)}`}>
                            {log.score}%
                          </span>
                          <Badge variant={getScoreBadge(log.score).variant}>
                            {getScoreBadge(log.score).text}
                          </Badge>
                        </div>
                      </div>
                      <Progress value={log.score} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}