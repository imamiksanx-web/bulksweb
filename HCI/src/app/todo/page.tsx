'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowLeft, 
  CheckCircle, 
  Plus, 
  RotateCcw,
  Trash2,
  Calendar,
  Target,
  Clock
} from 'lucide-react'

interface Todo {
  id: string
  task: string
  status: boolean
  date: string
  createdAt: string
}

export default function TodoPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTask, setNewTask] = useState('')
  const [addingTask, setAddingTask] = useState(false)
  const [loadingTasks, setLoadingTasks] = useState<string[]>([])

  useEffect(() => {
    fetchUserData()
    fetchTodos()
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

  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todo')
      if (response.ok) {
        const data = await response.json()
        setTodos(data.todos)
      }
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  const addTask = async () => {
    if (!newTask.trim()) return

    setAddingTask(true)

    try {
      const response = await fetch('/api/todo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ task: newTask.trim() }),
      })

      if (response.ok) {
        const data = await response.json()
        setTodos(prev => [data.todo, ...prev])
        setNewTask('')
      }
    } catch (error) {
      console.error('Error adding task:', error)
    } finally {
      setAddingTask(false)
    }
  }

  const toggleTask = async (taskId: string) => {
    setLoadingTasks(prev => [...prev, taskId])

    try {
      const response = await fetch(`/api/todo/${taskId}/toggle`, {
        method: 'PUT',
      })

      if (response.ok) {
        setTodos(prev => prev.map(todo =>
          todo.id === taskId
            ? { ...todo, status: !todo.status }
            : todo
        ))
      }
    } catch (error) {
      console.error('Error toggling task:', error)
    } finally {
      setLoadingTasks(prev => prev.filter(id => id !== taskId))
    }
  }

  const deleteTask = async (taskId: string) => {
    setLoadingTasks(prev => [...prev, taskId])

    try {
      const response = await fetch(`/api/todo/${taskId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setTodos(prev => prev.filter(todo => todo.id !== taskId))
      }
    } catch (error) {
      console.error('Error deleting task:', error)
    } finally {
      setLoadingTasks(prev => prev.filter(id => id !== taskId))
    }
  }

  const resetTodos = async () => {
    if (!confirm('Apakah Anda yakin ingin mereset semua todo?')) return

    try {
      const response = await fetch('/api/todo/reset', {
        method: 'POST',
      })

      if (response.ok) {
        fetchTodos()
      }
    } catch (error) {
      console.error('Error resetting todos:', error)
    }
  }

  const completedCount = todos.filter(todo => todo.status).length
  const totalCount = todos.length
  const completionRate = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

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
              <CheckCircle className="w-6 h-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">Todo List Harian</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tugas</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCount}</div>
              <p className="text-xs text-muted-foreground">tugas hari ini</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Selesai</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedCount}</div>
              <p className="text-xs text-muted-foreground">tugas selesai</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Progress</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-500">{Math.round(completionRate)}%</div>
              <Progress value={completionRate} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Add Task Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Tambah Tugas Baru</CardTitle>
            <CardDescription>
              Tambahkan tugas yang ingin Anda selesaikan hari ini
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                placeholder="Masukkan tugas baru..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                className="flex-1"
              />
              <Button 
                onClick={addTask} 
                disabled={addingTask || !newTask.trim()}
                className="bg-orange-500 hover:bg-orange-600"
              >
                {addingTask ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Todo List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Daftar Tugas</CardTitle>
                <CardDescription>
                  Tugas hari ini akan otomatis reset setiap pukul 00:00
                </CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={resetTodos}
                className="flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {todos.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Belum Ada Tugas
                </h3>
                <p className="text-gray-600 mb-4">
                  Tambahkan tugas pertama Anda untuk memulai hari yang produktif!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`flex items-center gap-3 p-4 rounded-lg border transition-colors ${
                      todo.status 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Checkbox
                      checked={todo.status}
                      onCheckedChange={() => toggleTask(todo.id)}
                      disabled={loadingTasks.includes(todo.id)}
                    />
                    <div className="flex-1">
                      <p className={`font-medium ${
                        todo.status 
                          ? 'line-through text-gray-500' 
                          : 'text-gray-900'
                      }`}>
                        {todo.task}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {new Date(todo.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {todo.status && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Selesai
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTask(todo.id)}
                        disabled={loadingTasks.includes(todo.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Tips Produktivitas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🎯 Mulai dengan Kecil</h4>
                <p className="text-sm text-blue-700">
                  Pecah tugas besar menjadi bagian-bagian kecil yang lebih mudah dikelola.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">⏰ Time Blocking</h4>
                <p className="text-sm text-green-700">
                  Alokasikan waktu spesifik untuk setiap tugas agar lebih fokus.
                </p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">🏆 Reward System</h4>
                <p className="text-sm text-orange-700">
                  Beri reward kecil setelah menyelesaikan tugas penting.
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">📱 Digital Detox</h4>
                <p className="text-sm text-purple-700">
                  Kurangi gangguan digital saat fokus menyelesaikan tugas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}