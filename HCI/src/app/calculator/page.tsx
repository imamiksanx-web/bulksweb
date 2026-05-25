'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { 
  ArrowLeft, 
  Calculator, 
  Target, 
  TrendingUp, 
  Activity,
  Info,
  CheckCircle
} from 'lucide-react'

export default function CalculatorPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [calculating, setCalculating] = useState(false)
  const [results, setResults] = useState<any>(null)
  const [selectedRecommendation, setSelectedRecommendation] = useState<any>(null)

  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    activityLevel: '',
    goal: ''
  })

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/user/profile')
      if (response.ok) {
        const userData = await response.json()
        setUser(userData.user)
        setFormData(prev => ({
          ...prev,
          goal: userData.user.target
        }))
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateNutrition = async () => {
    if (!user || !formData.age || !formData.gender || !formData.activityLevel) {
      alert('Mohon lengkapi semua data')
      return
    }

    setCalculating(true)
    
    // Calculate BMI
    const heightInMeters = user.height / 100
    const bmi = user.weight / (heightInMeters * heightInMeters)
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr
    if (formData.gender === 'male') {
      bmr = 10 * user.weight + 6.25 * user.height - 5 * parseInt(formData.age) + 5
    } else {
      bmr = 10 * user.weight + 6.25 * user.height - 5 * parseInt(formData.age) - 161
    }

    // Activity multipliers
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    }

    const tdee = bmr * activityMultipliers[formData.activityLevel as keyof typeof activityMultipliers]

    // Calculate targets based on goal
    let calorieTarget = tdee
    let proteinTarget = user.weight * 2.2 // 2.2g per kg
    let fatTarget = user.weight * 1.0 // 1g per kg
    let carbTarget = (calorieTarget - (proteinTarget * 4) - (fatTarget * 9)) / 4

    if (formData.goal === 'bulking') {
      calorieTarget += 300
      proteinTarget = user.weight * 2.5
    } else if (formData.goal === 'cutting') {
      calorieTarget -= 300
      proteinTarget = user.weight * 2.5
    }

    // Generate recommendations
    const recommendations = generateRecommendations(formData.goal, bmi, tdee, calorieTarget)

    const calculationResults = {
      bmi: bmi.toFixed(1),
      bmiStatus: getBMIStatus(bmi),
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      calorieTarget: Math.round(calorieTarget),
      proteinTarget: Math.round(proteinTarget),
      fatTarget: Math.round(fatTarget),
      carbTarget: Math.round(carbTarget),
      recommendations
    }

    setResults(calculationResults)
    setCalculating(false)
  }

  const getBMIStatus = (bmi: number) => {
    if (bmi < 18.5) return 'Underweight'
    if (bmi < 25) return 'Normal'
    if (bmi < 30) return 'Overweight'
    return 'Obese'
  }

  const generateRecommendations = (goal: string, bmi: number, tdee: number, calorieTarget: number) => {
    const recommendations = []

    if (goal === 'bulking') {
      recommendations.push(
        { id: 1, title: 'Bulking Bersih', description: 'Fokus pada makanan berkualitas tinggi dengan surplus 300 kalori', difficulty: 'Moderate' },
        { id: 2, title: 'Lean Bulk', description: 'Surplus kalori minimal dengan fokus protein tinggi', difficulty: 'Hard' },
        { id: 3, title: 'Dirty Bulk', description: 'Surplus kalori tinggi untuk berat badan naik cepat', difficulty: 'Easy' }
      )
    } else if (goal === 'cutting') {
      recommendations.push(
        { id: 1, title: 'Cutting Bertahap', description: 'Defisit 300 kalori dengan cardio 3x seminggu', difficulty: 'Moderate' },
        { id: 2, title: 'Aggressive Cut', description: 'Defisit 500 kalori untuk hasil cepat', difficulty: 'Hard' },
        { id: 3, title: 'Slow Cut', description: 'Defisit 200 kalori untuk menjaga otot maksimal', difficulty: 'Easy' }
      )
    } else {
      recommendations.push(
        { id: 1, title: 'Body Recomposition', description: 'Pertahankan kalori, fokus pada komposisi tubuh', difficulty: 'Hard' },
        { id: 2, title: 'Maintenance Plus', description: 'TDEE + 100 kalori untuk performa optimal', difficulty: 'Moderate' },
        { id: 3, title: 'Active Lifestyle', description: 'Fokus pada aktivitas fisik dan nutrisi seimbang', difficulty: 'Easy' }
      )
    }

    return recommendations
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
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Kalkulator Gizi</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Data Diri</CardTitle>
                <CardDescription>
                  Lengkapi data untuk perhitungan akurat
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="age">Usia</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="25"
                    value={formData.age}
                    onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="gender">Jenis Kelamin</Label>
                  <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jenis kelamin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Pria</SelectItem>
                      <SelectItem value="female">Wanita</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="activity">Tingkat Aktivitas</Label>
                  <Select value={formData.activityLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih tingkat aktivitas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (Jarang bergerak)</SelectItem>
                      <SelectItem value="light">Light (1-3x/minggu olahraga)</SelectItem>
                      <SelectItem value="moderate">Moderate (3-5x/minggu olahraga)</SelectItem>
                      <SelectItem value="active">Active (6-7x/minggu olahraga)</SelectItem>
                      <SelectItem value="very_active">Very Active (Olahraga berat setiap hari)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="goal">Target</Label>
                  <Select value={formData.goal} onValueChange={(value) => setFormData(prev => ({ ...prev, goal: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih target" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bulking">Bulking (Naik berat)</SelectItem>
                      <SelectItem value="cutting">Cutting (Turun berat)</SelectItem>
                      <SelectItem value="maintain">Maintain (Pertahankan)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Data Saat Ini:</h4>
                    <div className="space-y-1 text-sm">
                      <p>Berat: {user?.weight} kg</p>
                      <p>Tinggi: {user?.height} cm</p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={calculateNutrition} 
                  className="w-full bg-orange-500 hover:bg-orange-600"
                  disabled={calculating}
                >
                  {calculating ? 'Menghitung...' : 'Hitung Nutrisi'}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {results ? (
              <div className="space-y-6">
                {/* BMI & BMR Results */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-orange-500" />
                        BMI & Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-orange-500 mb-2">{results.bmi}</div>
                        <Badge variant={results.bmiStatus === 'Normal' ? 'default' : 'secondary'}>
                          {results.bmiStatus}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-500" />
                        BMR & TDEE
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>BMR:</span>
                          <span className="font-semibold">{results.bmr} kalori</span>
                        </div>
                        <div className="flex justify-between">
                          <span>TDEE:</span>
                          <span className="font-semibold">{results.tdee} kalori</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Macro Targets */}
                <Card>
                  <CardHeader>
                    <CardTitle>Target Harian</CardTitle>
                    <CardDescription>
                      Kebutuhan nutrisi harian untuk target {formData.goal} Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-500">{results.calorieTarget}</div>
                        <p className="text-sm text-gray-600">Kalori</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-500">{results.proteinTarget}g</div>
                        <p className="text-sm text-gray-600">Protein</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-500">{results.fatTarget}g</div>
                        <p className="text-sm text-gray-600">Lemak</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-500">{results.carbTarget}g</div>
                        <p className="text-sm text-gray-600">Karbohidrat</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle>Rekomendasi Program</CardTitle>
                    <CardDescription>
                      Pilih program yang sesuai dengan gaya hidup Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {results.recommendations.map((rec: any) => (
                        <div 
                          key={rec.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedRecommendation?.id === rec.id 
                              ? 'border-orange-500 bg-orange-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedRecommendation(rec)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold">{rec.title}</h4>
                              <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                            </div>
                            <Badge variant="outline">{rec.difficulty}</Badge>
                          </div>
                          {selectedRecommendation?.id === rec.id && (
                            <div className="mt-3 flex items-center text-green-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              <span className="text-sm">Program dipilih</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Link href="/recipes">
                    <Button className="bg-orange-500 hover:bg-orange-600">
                      Lihat Resep
                    </Button>
                  </Link>
                  <Link href="/progress">
                    <Button variant="outline">
                      Track Progress
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Calculator className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Belum Ada Perhitungan
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Lengkapi data diri dan klik "Hitung Nutrisi" untuk mendapatkan rekomendasi personal.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg text-left">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-500 mt-0.5" />
                      <div className="text-sm text-blue-700">
                        <p className="font-semibold mb-1">Tips:</p>
                        <ul className="space-y-1">
                          <li>• BMI mengukur rasio berat dan tinggi badan</li>
                          <li>• BMR adalah kalori yang dibakar saat istirahat</li>
                          <li>• TDEE adalah total kalori yang dibakar per hari</li>
                          <li>• Pilih target yang sesuai dengan goal Anda</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}