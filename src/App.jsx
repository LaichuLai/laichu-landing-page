import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Youtube, ExternalLink, Play, Users, TrendingUp, Lightbulb, Zap } from 'lucide-react'
import './App.css'

function App() {
  // 影片數據
  const featuredVideos = [
    {
      id: 1,
      title: "【ChatGPT】國外論壇瘋傳 600萬點閱 AI超級提示詞！",
      views: "135K",
      duration: "6:32",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "AI 工具應用"
    },
    {
      id: 2,
      title: "【情報】帶你體驗 GPT-4o 最新圖片模型，效果強得驚人",
      views: "138K",
      duration: "8:46",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "AI 工具應用"
    },
    {
      id: 3,
      title: "【Skywork】嚇歪～內容創作、調研人員必備的AI 工具！",
      views: "831",
      duration: "8:51",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "生產力工具"
    }
  ]

  const videoCategories = [
    {
      title: "AI 工具應用",
      icon: <Zap className="w-6 h-6" />,
      description: "最新 AI 工具評測與教學",
      videos: [
        { title: "ChatGPT 提示詞優化", views: "135K", duration: "6:32" },
        { title: "GPT-4o 圖片模型實測", views: "138K", duration: "8:46" },
        { title: "AI 圖轉影片教學", views: "18K", duration: "6:58" },
        { title: "DomoAI 影片生成", views: "975", duration: "5:40" }
      ]
    },
    {
      title: "生產力工具",
      icon: <TrendingUp className="w-6 h-6" />,
      description: "提升工作效率的實用工具",
      videos: [
        { title: "Skywork 內容創作工具", views: "831", duration: "8:51" },
        { title: "PDF OCR 文字辨識", views: "1.4K", duration: "8:36" },
        { title: "iPhone 逐字稿錄音", views: "661", duration: "7:11" },
        { title: "HyRead 電子書破解", views: "63K", duration: "10:42" }
      ]
    },
    {
      title: "科技新知",
      icon: <Lightbulb className="w-6 h-6" />,
      description: "前沿科技趨勢與產業動態",
      videos: [
        { title: "Gemini Live 亞洲開放", views: "29K", duration: "8:55" },
        { title: "安卓機 AI 功能全面支援", views: "790", duration: "6:48" },
        { title: "Copilot Vision 瀏覽器", views: "1.9K", duration: "9:00" },
        { title: "Grok AI 伴侶互動", views: "4.7K", duration: "6:50" }
      ]
    },
    {
      title: "創意生活",
      icon: <Users className="w-6 h-6" />,
      description: "創作靈感與生活應用",
      videos: [
        { title: "煉獄杏壽郎與我的一天", views: "1.9K", duration: "2:04" },
        { title: "AI 旅遊影片製作", views: "1.7K", duration: "8:46" },
        { title: "AI 繪本比賽參與", views: "681", duration: "10:42" },
        { title: "動漫角色 AI 生成", views: "2.3K", duration: "7:54" }
      ]
    }
  ]

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* 導覽列 */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold text-foreground">Laichu萊丘</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="nav-link text-foreground hover:text-primary">
                關於我
              </button>
              <button onClick={() => scrollToSection('featured')} className="nav-link text-foreground hover:text-primary">
                精選影片
              </button>
              <button onClick={() => scrollToSection('categories')} className="nav-link text-foreground hover:text-primary">
                影片分類
              </button>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Youtube className="w-4 h-4" />
                <span>YouTube 頻道</span>
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* 主視覺區塊 */}
      <section className="hero-gradient tech-pattern pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-coffee mb-6">
              Better Tech, <br />
              <span className="text-primary">Better Life</span>
            </h1>
            <p className="text-xl md:text-2xl text-coffee/80 mb-8 leading-relaxed">
              「生產力 × 創作者 × 自我成長」<br />
              探索 AI 工具、提升效率、創造更好的數位生活
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="cta-button text-coffee font-semibold px-8 py-3">
                <Youtube className="w-5 h-5 mr-2" />
                前往 YouTube 頻道
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection('featured')} className="px-8 py-3">
                <Play className="w-5 h-5 mr-2" />
                觀看精選影片
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 關於我區塊 */}
      <section id="about" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">關於 Laichu萊丘</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-left">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  我是萊丘，一個熱愛探索科技與分享知識的創作者。在這個快速變化的數位時代，
                  我致力於為大家帶來最實用的 AI 工具評測、生產力技巧，以及科技趨勢分析。
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  透過深入淺出的教學影片，希望能幫助每一位觀眾在工作與生活中，
                  善用科技工具提升效率，實現「Better Tech, Better Life」的理念。
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">AI 工具專家</Badge>
                  <Badge variant="secondary">生產力達人</Badge>
                  <Badge variant="secondary">科技評測</Badge>
                  <Badge variant="secondary">內容創作</Badge>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 bg-secondary rounded-full flex items-center justify-center wood-texture">
                  <div className="w-48 h-48 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-6xl text-primary-foreground">👨‍💻</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* 精選影片區塊 */}
      <section id="featured" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">精選影片</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredVideos.map((video) => (
              <Card key={video.id} className="video-card cursor-pointer">
                <div className="relative">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2">
                    <Badge variant="secondary">{video.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg line-clamp-2">{video.title}</CardTitle>
                  <CardDescription className="flex items-center space-x-2">
                    <span>{video.views} 次觀看</span>
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* 影片分類區塊 */}
      <section id="categories" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">影片分類</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {videoCategories.map((category, index) => (
              <Card key={index} className="p-6">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 bg-primary/20 rounded-lg text-primary">
                      {category.icon}
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.videos.map((video, videoIndex) => (
                      <div key={videoIndex} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-clamp-1">{video.title}</h4>
                          <p className="text-xs text-muted-foreground">{video.views} 次觀看 • {video.duration}</p>
                        </div>
                        <Play className="w-4 h-4 text-primary ml-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 頁尾 */}
      <footer className="bg-coffee text-cream py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-coffee font-bold">L</span>
            </div>
            <span className="text-xl font-bold">Laichu萊丘</span>
          </div>
          <p className="text-cream/80 mb-6">Better Tech, Better Life</p>
          <div className="flex justify-center space-x-6 mb-6">
            <Button variant="ghost" size="sm" className="text-cream hover:text-primary">
              <Youtube className="w-5 h-5 mr-2" />
              YouTube
            </Button>
            <Button variant="ghost" size="sm" className="text-cream hover:text-primary">
              Instagram
            </Button>
            <Button variant="ghost" size="sm" className="text-cream hover:text-primary">
              聯絡合作
            </Button>
          </div>
          <div className="border-t border-cream/20 pt-6">
            <p className="text-sm text-cream/60">
              © 2025 Laichu萊丘. 本網站由 Manus AI 協助製作.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
