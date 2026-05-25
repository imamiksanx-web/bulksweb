'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Target, 
  Calculator, 
  Utensils, 
  TrendingUp, 
  Heart, 
  CheckCircle,
  Plus,
  User,
  LogOut,
  Activity,
  Moon,
  Smartphone
} from 'lucide-react'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch user data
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

    fetchUserData()
  }, [])

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      window.location.href = '/'
    } catch (error) {
      console.error('Logout error:', error)
    }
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

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-6">
            <p className="text-center mb-4">Silakan login terlebih dahulu</p>
            <Link href="/auth/login">
              <Button className="w-full">Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Calculate BMI
  const bmi = user.weight / ((user.height / 100) ** 2)
  const bmiStatus = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese'

  // Calculate BMR using Mifflin-St Jeor Equation
  const bmr = 10 * user.weight + 6.25 * user.height - 5 * 25 + 5 // Assuming age 25 and male
  const tdee = bmr * 1.5 // Assuming moderate activity level

  // Calculate daily calorie target based on goal
  const dailyCalorieTarget = user.target === 'bulking' ? tdee + 300 : 
                            user.target === 'cutting' ? tdee - 300 : tdee

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">BULKS</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-700">{user.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Selamat Datang Kembali, {user.name}! 👋
          </h1>
          <p className="text-gray-600">
            Mari capai target {user.target === 'bulking' ? 'bulking' : user.target === 'cutting' ? 'cutting' : 'maintain'} Anda hari ini
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">BMI</CardTitle>
              <Calculator className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{bmi.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">
                Status: <Badge variant={bmiStatus === 'Normal' ? 'default' : 'secondary'}>{bmiStatus}</Badge>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">TDEE</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(tdee)}</div>
              <p className="text-xs text-muted-foreground">kalori/hari</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Target Kalori</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(dailyCalorieTarget)}</div>
              <p className="text-xs text-muted-foreground">
                {user.target === 'bulking' ? '+300 dari TDEE' : user.target === 'cutting' ? '-300 dari TDEE' : 'Sama dengan TDEE'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Berat Badan</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.weight} kg</div>
              <p className="text-xs text-muted-foreground">Tinggi: {user.height} cm</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Akses cepat ke fitur-fitur utama BULKS
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Link href="/calculator">
                  <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                    <Calculator className="w-6 h-6 mb-2 text-orange-500" />
                    <span>Kalkulator Gizi</span>
                  </Button>
                </Link>
                <Link href="/recipes">
                  <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                    <Utensils className="w-6 h-6 mb-2 text-orange-500" />
                    <span>500+ Resep</span>
                  </Button>
                </Link>
                <Link href="/progress">
                  <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                    <TrendingUp className="w-6 h-6 mb-2 text-orange-500" />
                    <span>Progress Tracker</span>
                  </Button>
                </Link>
                <Link href="/lifestyle">
                  <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                    <Heart className="w-6 h-6 mb-2 text-orange-500" />
                    <span>Lifestyle</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today's Todo</CardTitle>
              <CardDescription>
                Tugas harian Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { task: 'Minum 2L air', completed: true },
                  { task: 'Olahraga 30 menit', completed: false },
                  { task: 'Makan 5x sehari', completed: false },
                  { task: 'Tidur 8 jam', completed: false }
                ].map((todo, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 ${todo.completed ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className={`text-sm ${todo.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                      {todo.task}
                    </span>
                  </div>
                ))}
              </div>
              <Link href="/todo">
                <Button variant="ghost" size="sm" className="w-full mt-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Lihat Semua
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Lifestyle Score */}
        <Card>
          <CardHeader>
            <CardTitle>Lifestyle Score Hari Ini</CardTitle>
            <CardDescription>
              Monitoring kesehatan harian Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Moon className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold">Tidur</h4>
                <p className="text-2xl font-bold text-blue-600">7.5h</p>
                <Progress value={94} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-semibold">Olahraga</h4>
                <p className="text-2xl font-bold text-green-600">45m</p>
                <Progress value={75} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Utensils className="w-8 h-8 text-orange-600" />
                </div>
                <h4 className="font-semibold">Makan</h4>
                <p className="text-2xl font-bold text-orange-600">4x</p>
                <Progress value={80} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Smartphone className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-semibold">Screen Time</h4>
                <p className="text-2xl font-bold text-purple-600">3h</p>
                <Progress value={60} className="mt-2" />
              </div>
            </div>
            <div className="mt-6 text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">77%</div>
              <p className="text-gray-600">Lifestyle Score Hari Ini</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}