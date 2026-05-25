'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowLeft, 
  TrendingUp, 
  Camera, 
  Upload,
  Calendar,
  Target,
  Activity,
  Plus,
  Trash2
} from 'lucide-react'

interface ProgressEntry {
  id: string
  date: string
  weight: number
  photo?: string
  createdAt: string
}

export default function ProgressPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [progressEntries, setProgressEntries] = useState<ProgressEntry[]>([])
  const [newWeight, setNewWeight] = useState('')
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string>('')
  const [addingEntry, setAddingEntry] = useState(false)

  useEffect(() => {
    fetchUserData()
    fetchProgress()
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

  const fetchProgress = async () => {
    try {
      const response = await fetch('/api/progress')
      if (response.ok) {
        const data = await response.json()
        setProgressEntries(data.progress)
      }
    } catch (error) {
      console.error('Error fetching progress:', error)
    }
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedPhoto(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const addProgressEntry = async () => {
    if (!newWeight || parseFloat(newWeight) <= 0) {
      alert('Masukkan berat badan yang valid')
      return
    }

    setAddingEntry(true)

    try {
      const formData = new FormData()
      formData.append('weight', newWeight)
      if (selectedPhoto) {
        formData.append('photo', selectedPhoto)
      }

      const response = await fetch('/api/progress', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        setProgressEntries(prev => [data.progress, ...prev])
        setNewWeight('')
        setSelectedPhoto(null)
        setPhotoPreview('')
      }
    } catch (error) {
      console.error('Error adding progress entry:', error)
    } finally {
      setAddingEntry(false)
    }
  }

  const deleteProgressEntry = async (entryId: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus entry ini?')) return

    try {
      const response = await fetch(`/api/progress/${entryId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setProgressEntries(prev => prev.filter(entry => entry.id !== entryId))
      }
    } catch (error) {
      console.error('Error deleting progress entry:', error)
    }
  }

  const calculateProgress = () => {
    if (progressEntries.length < 2) return { change: 0, percentage: 0 }
    
    const latest = progressEntries[0].weight
    const first = progressEntries[progressEntries.length - 1].weight
    const change = latest - first
    const percentage = first > 0 ? (change / first) * 100 : 0
    
    return { change, percentage }
  }

  const getTargetProgress = () => {
    if (!user || progressEntries.length === 0) return 0
    
    const currentWeight = progressEntries[0].weight
    const targetWeight = user.target === 'bulking' ? user.weight + 5 : 
                        user.target === 'cutting' ? user.weight - 5 : 
                        user.weight
    
    const totalChange = targetWeight - user.weight
    const currentChange = currentWeight - user.weight
    
    if (totalChange === 0) return 100
    return Math.max(0, Math.min(100, (currentChange / totalChange) * 100))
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

  const progress = calculateProgress()
  const targetProgress = getTargetProgress()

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
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">Progress Tracker</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Berat Saat Ini</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {progressEntries.length > 0 ? `${progressEntries[0].weight} kg` : '-'}
              </div>
              <p className="text-xs text-muted-foreground">terakhir diukur</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Perubahan</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${progress.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {progress.change >= 0 ? '+' : ''}{progress.change.toFixed(1)} kg
              </div>
              <p className="text-xs text-muted-foreground">
                {progress.percentage >= 0 ? '+' : ''}{progress.percentage.toFixed(1)}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Target Progress</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-500">{Math.round(targetProgress)}%</div>
              <Progress value={targetProgress} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progressEntries.length}</div>
              <p className="text-xs text-muted-foreground">catatan progress</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add New Entry */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Tambah Progress Baru</CardTitle>
                <CardDescription>
                  Catat berat badan dan foto progres hari ini
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="weight">Berat Badan (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    placeholder="65.5"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="photo">Foto Progress (Opsional)</Label>
                  <div className="mt-2">
                    {photoPreview ? (
                      <div className="relative">
                        <img
                          src={photoPreview}
                          alt="Preview"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <Button
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2"
                          onClick={() => {
                            setSelectedPhoto(null)
                            setPhotoPreview('')
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-sm text-gray-600 mb-2">
                          Klik untuk upload foto
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoChange}
                          className="hidden"
                          id="photo-upload"
                        />
                        <Button
                          variant="outline"
                          onClick={() => document.getElementById('photo-upload')?.click()}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Pilih Foto
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={addProgressEntry}
                  disabled={addingEntry || !newWeight}
                  className="w-full bg-orange-500 hover:bg-orange-600"
                >
                  {addingEntry ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Entry
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Progress History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Riwayat Progress</CardTitle>
                <CardDescription>
                  Timeline perubahan berat badan Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                {progressEntries.length === 0 ? (
                  <div className="text-center py-12">
                    <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Belum Ada Data
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Mulai tracking progress Anda dengan menambahkan entry pertama.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {progressEntries.map((entry, index) => (
                      <div
                        key={entry.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex-shrink-0">
                          {entry.photo ? (
                            <img
                              src={entry.photo}
                              alt="Progress"
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Camera className="w-6 h-6 text-gray-400" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-lg">{entry.weight} kg</span>
                            {index === 0 && (
                              <Badge variant="secondary">Terbaru</Badge>
                            )}
                          </div>
                          <div className="text-sm text-gray-600">
                            {new Date(entry.date).toLocaleDateString('id-ID', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                          {index < progressEntries.length - 1 && (
                            <div className="text-sm mt-1">
                              <span className={`font-medium ${
                                entry.weight > progressEntries[index + 1].weight 
                                  ? 'text-green-600' 
                                  : 'text-red-600'
                              }`}>
                                {entry.weight > progressEntries[index + 1].weight ? '+' : ''}
                                {(entry.weight - progressEntries[index + 1].weight).toFixed(1)} kg
                              </span>
                              <span className="text-gray-500 ml-1">
                                dari sebelumnya
                              </span>
                            </div>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteProgressEntry(entry.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tips Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips Tracking Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">⏰ Konsistensi adalah Kunci</h4>
                <p className="text-sm text-blue-700">
                  Ukur berat badan pada waktu yang sama setiap hari untuk hasil yang akurat.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">📸 Foto Progress</h4>
                <p className="text-sm text-green-700">
                  Ambil foto dengan lighting yang sama dan pose yang konsisten.
                </p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">📊 Fokus pada Trend</h4>
                <p className="text-sm text-orange-700">
                  Jangan fokus pada fluktuasi harian, lihat trend mingguan dan bulanan.
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">🎯 Realistis</h4>
                <p className="text-sm text-purple-700">
                  Target penurunan/kenaikan berat yang sehat adalah 0.5-1 kg per minggu.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}