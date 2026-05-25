'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Calculator, 
  Utensils, 
  TrendingUp, 
  CheckCircle, 
  Target, 
  Heart,
  Clock,
  DollarSign,
  Users,
  Star,
  ArrowRight
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">BULKS</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/login">
            <Button variant="ghost">Masuk</Button>
          </Link>
          <Link href="/auth/register">
            <Button>Mulai Sekarang</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-100">
            🎯 Sistem Nutrisi untuk Mahasiswa
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Bulking & Cutting
            <span className="text-orange-500"> Tanpa Pusing</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Aplikasi web yang membantu mahasiswa mengatur pola makan, 
            memantau kalori, memilih 500+ resep murah, dan mencapai target tubuh ideal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                Mulai Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">
                Lihat Fitur
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {[
            { icon: Users, label: "Mahasiswa Aktif", value: "10,000+" },
            { icon: Utensils, label: "Resep Sehat", value: "500+" },
            { icon: DollarSign, label: "Hemat Biaya", value: "Rp 10rb/hari" },
            { icon: Star, label: "Rating", value: "4.8/5" }
          ].map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Fitur Lengkap untuk Targetmu
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Semua yang kamu butuhkan untuk mencapai target bulking atau cutting dengan efektif.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calculator,
                title: "Kalkulator Gizi",
                description: "Hitung BMI, BMR, dan TDEE otomatis dengan 150 rekomendasi personal.",
                features: ["BMI Calculator", "TDEE Analysis", "Personal Recommendations"]
              },
              {
                icon: Utensils,
                title: "500+ Resep Murah",
                description: "Pilihan resep sehat dengan estimasi kalori dan biaya yang terjangkau.",
                features: ["Filter Harga", "Search by Name", "Add to Favorites"]
              },
              {
                icon: TrendingUp,
                title: "Progress Tracker",
                description: "Pantau berat badan dan foto progres dengan grafik mingguan/bulanan.",
                features: ["Weight Tracking", "Photo Progress", "Visual Charts"]
              },
              {
                icon: Heart,
                title: "Lifestyle Tracker",
                description: "Monitor tidur, olahraga, makan, dan tingkat stres harian.",
                features: ["Daily Input", "Lifestyle Score", "Weekly Reports"]
              },
              {
                icon: CheckCircle,
                title: "Todo List Harian",
                description: "Atur tugas harian dengan reset otomatis setiap pukul 00:00.",
                features: ["Daily Tasks", "Auto Reset", "Progress Tracking"]
              },
              {
                icon: Clock,
                title: "Dashboard Lengkap",
                description: "Lihat semua metrik penting dalam satu tampilan yang intuitif.",
                features: ["All-in-One View", "Real-time Updates", "Easy Navigation"]
              }
            ].map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Cara Kerja BULKS
            </h2>
            <p className="text-xl text-gray-600">
              Tiga langkah mudah untuk mencapai target tubuh ideal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Daftar & Input Data",
                description: "Buat akun dan masukkan data tinggi, berat, dan target (bulking/cutting)."
              },
              {
                step: "2", 
                title: "Dapatkan Rekomendasi",
                description: "System menghitung kebutuhan kalori dan memberikan 150 saran personal."
              },
              {
                step: "3",
                title: "Track & Monitor",
                description: "Pantau progress harian, ikuti resep, dan atur lifestyle untuk hasil maksimal."
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-4">
            Siap Mencapai Target Tubuh Ideal?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Bergabunglah dengan 10,000+ mahasiswa yang sudah menggunakan BULKS untuk transformasi mereka.
          </p>
          <Link href="/auth/register">
            <Button size="lg" variant="secondary" className="bg-white text-orange-500 hover:bg-gray-100 px-8">
              Mulai Sekarang - Gratis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">BULKS</span>
              </div>
              <p className="text-gray-400">
                Sistem nutrisi dan lifestyle tracker untuk mahasiswa Indonesia.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Fitur</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Kalkulator Gizi</li>
                <li>500+ Resep</li>
                <li>Progress Tracker</li>
                <li>Lifestyle Monitoring</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <p className="text-gray-400 mb-4">
                Follow kami untuk tips sehat setiap hari.
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BULKS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}