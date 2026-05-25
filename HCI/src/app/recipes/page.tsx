'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  ArrowLeft, 
  Utensils, 
  Search,
  Filter,
  Heart,
  Clock,
  DollarSign,
  Star,
  Grid3X3,
  List
} from 'lucide-react'

interface Recipe {
  id: string
  name: string
  ingredients: string
  steps: string
  calories: number
  protein: number
  carbs: number
  fat: number
  estimatedCost: number
  category: string
  image?: string
  isFavorite?: boolean
}

export default function RecipesPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [loadingFavorites, setLoadingFavorites] = useState<string[]>([])

  // Sample data - in production, this would come from database
  const sampleRecipes: Recipe[] = [
    {
      id: '1',
      name: 'Ayam Bakar Madu',
      ingredients: '500g dada ayam, 3 sdm madu, 2 sdm kecap, bumbu halus',
      steps: 'Marinasi ayam dengan bumbu, bakar hingga matang',
      calories: 350,
      protein: 45,
      carbs: 25,
      fat: 8,
      estimatedCost: 15000,
      category: 'protein',
      image: '/api/placeholder/300/200'
    },
    {
      id: '2',
      name: 'Nasi Merah dengan Telur',
      ingredients: '100g nasi merah, 2 butir telur, sayuran',
      steps: 'Masak nasi merah, orak-arik telur dengan sayuran',
      calories: 420,
      protein: 28,
      carbs: 45,
      fat: 12,
      estimatedCost: 8000,
      category: 'karbohidrat',
      image: '/api/placeholder/300/200'
    },
    {
      id: '3',
      name: 'Salmon Panggang',
      ingredients: '200g salmon fillet, lemon, olive oil, herbs',
      steps: 'Panggang salmon dengan bumbu hingga matang',
      calories: 380,
      protein: 42,
      carbs: 5,
      fat: 22,
      estimatedCost: 35000,
      category: 'protein',
      image: '/api/placeholder/300/200'
    },
    {
      id: '4',
      name: 'Oatmeal dengan Buah',
      ingredients: '50g oatmeal, 200ml susu, pisang, berries',
      steps: 'Masak oatmeal dengan susu, tambahkan potongan buah',
      calories: 280,
      protein: 12,
      carbs: 42,
      fat: 6,
      estimatedCost: 10000,
      category: 'sarapan',
      image: '/api/placeholder/300/200'
    },
    {
      id: '5',
      name: 'Smoothie Protein',
      ingredients: '1 scoop protein powder, 200ml almond milk, banana, peanut butter',
      steps: 'Blend semua ingredients hingga smooth',
      calories: 320,
      protein: 35,
      carbs: 28,
      fat: 8,
      estimatedCost: 12000,
      category: 'minuman',
      image: '/api/placeholder/300/200'
    },
    {
      id: '6',
      name: 'Tumis Sayuran',
      ingredients: 'Broccoli, wortel, paprika, tofu, saus tiram',
      steps: 'Tumis sayuran dengan tofu dan bumbu',
      calories: 180,
      protein: 15,
      carbs: 20,
      fat: 6,
      estimatedCost: 7000,
      category: 'vegetarian',
      image: '/api/placeholder/300/200'
    }
  ]

  useEffect(() => {
    fetchUserData()
    setRecipes(sampleRecipes)
    setFilteredRecipes(sampleRecipes)
  }, [])

  useEffect(() => {
    filterRecipes()
  }, [searchTerm, selectedCategory, priceRange, recipes])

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

  const filterRecipes = () => {
    let filtered = recipes

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(recipe => recipe.category === selectedCategory)
    }

    // Filter by price range
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number)
      filtered = filtered.filter(recipe => {
        if (max) {
          return recipe.estimatedCost >= min && recipe.estimatedCost <= max
        }
        return recipe.estimatedCost >= min
      })
    }

    setFilteredRecipes(filtered)
  }

  const toggleFavorite = async (recipeId: string) => {
    if (!user) {
      alert('Silakan login terlebih dahulu')
      return
    }

    setLoadingFavorites(prev => [...prev, recipeId])

    try {
      const response = await fetch('/api/recipes/favorite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ recipeId }),
      })

      if (response.ok) {
        setRecipes(prev => prev.map(recipe => 
          recipe.id === recipeId 
            ? { ...recipe, isFavorite: !recipe.isFavorite }
            : recipe
        ))
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    } finally {
      setLoadingFavorites(prev => prev.filter(id => id !== recipeId))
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
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">500+ Resep Sehat</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Cari resep atau bahan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                <SelectItem value="protein">Protein</SelectItem>
                <SelectItem value="karbohidrat">Karbohidrat</SelectItem>
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="sarapan">Sarapan</SelectItem>
                <SelectItem value="minuman">Minuman</SelectItem>
              </SelectContent>
            </Select>

            {/* Price Filter */}
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Rentang Harga" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Harga</SelectItem>
                <SelectItem value="0-10000">{'< Rp 10.000'}</SelectItem>
                <SelectItem value="10000-20000">Rp 10.000 - 20.000</SelectItem>
                <SelectItem value="20000-30000">Rp 20.000 - 30.000</SelectItem>
                <SelectItem value="30000-999999">{'> Rp 30.000'}</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Menampilkan {filteredRecipes.length} dari {recipes.length} resep
            </p>
          </div>
        </div>

        {/* Recipe Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 relative">
                  <img 
                    src={recipe.image} 
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(recipe.id)}
                    disabled={loadingFavorites.includes(recipe.id)}
                  >
                    <Heart 
                      className={`w-4 h-4 ${recipe.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
                    />
                  </Button>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{recipe.name}</CardTitle>
                    <Badge variant="secondary">{recipe.category}</Badge>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {recipe.ingredients}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-500">{recipe.calories}</div>
                      <div className="text-xs text-gray-600">Kalori</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-500">{recipe.protein}g</div>
                      <div className="text-xs text-gray-600">Protein</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <DollarSign className="w-4 h-4" />
                      Rp {recipe.estimatedCost.toLocaleString('id-ID')}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      30 menit
                    </div>
                  </div>

                  <Button className="w-full bg-orange-500 hover:bg-orange-600">
                    Lihat Resep
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRecipes.map((recipe) => (
              <Card key={recipe.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="w-32 h-24 bg-gray-200 rounded-lg flex-shrink-0">
                      <img 
                        src={recipe.image} 
                        alt={recipe.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold">{recipe.name}</h3>
                          <Badge variant="secondary" className="mt-1">{recipe.category}</Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleFavorite(recipe.id)}
                          disabled={loadingFavorites.includes(recipe.id)}
                        >
                          <Heart 
                            className={`w-4 h-4 ${recipe.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
                          />
                        </Button>
                      </div>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">{recipe.ingredients}</p>
                      
                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-orange-500">{recipe.calories}</span>
                          <span className="text-gray-600">kalori</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-green-500">{recipe.protein}g</span>
                          <span className="text-gray-600">protein</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          <span>Rp {recipe.estimatedCost.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>30 menit</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button className="bg-orange-500 hover:bg-orange-600">
                        Lihat Resep
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <Utensils className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Tidak Ada Resep Ditemukan
            </h3>
            <p className="text-gray-600 mb-4">
              Coba ubah filter atau kata kunci pencarian
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
                setPriceRange('all')
              }}
            >
              Reset Filter
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}