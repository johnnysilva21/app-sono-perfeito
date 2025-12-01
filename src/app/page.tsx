"use client"

import { useState } from "react"
import { Moon, Sun, Clock, BookOpen, Utensils, Activity, Bell, Users, Plus, TrendingUp, Calendar, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

interface SleepEntry {
  date: string
  bedTime: string
  wakeTime: string
  quality: number
  notes: string
}

export default function SonoPerfeito() {
  const [sleepEntries, setSleepEntries] = useState<SleepEntry[]>([])
  const [bedTime, setBedTime] = useState("22:00")
  const [wakeTime, setWakeTime] = useState("06:00")
  const [sleepQuality, setSleepQuality] = useState(3)
  const [sleepNotes, setSleepNotes] = useState("")

  const handleAddEntry = () => {
    const newEntry: SleepEntry = {
      date: new Date().toLocaleDateString('pt-BR'),
      bedTime,
      wakeTime,
      quality: sleepQuality,
      notes: sleepNotes
    }
    setSleepEntries([newEntry, ...sleepEntries])
    setSleepNotes("")
  }

  const calculateSleepHours = (bed: string, wake: string) => {
    const [bedH, bedM] = bed.split(':').map(Number)
    const [wakeH, wakeM] = wake.split(':').map(Number)
    let hours = wakeH - bedH
    let minutes = wakeM - bedM
    if (hours < 0) hours += 24
    if (minutes < 0) {
      hours -= 1
      minutes += 60
    }
    return `${hours}h ${minutes}m`
  }

  const foodTips = [
    { title: "Banana", desc: "Rica em magnésio e potássio, ajuda a relaxar os músculos", icon: "🍌" },
    { title: "Iogurte Natural", desc: "Contém triptofano que promove o sono", icon: "🥛" },
    { title: "Chá de Camomila", desc: "Propriedades calmantes naturais", icon: "🍵" },
    { title: "Amêndoas", desc: "Fonte de melatonina e magnésio", icon: "🥜" },
  ]

  const activities = [
    { title: "Respiração 4-7-8", desc: "Inspire por 4s, segure 7s, expire por 8s", icon: Activity },
    { title: "Meditação Guiada", desc: "10 minutos antes de dormir", icon: Heart },
    { title: "Alongamento Suave", desc: "Relaxe a tensão muscular", icon: Activity },
    { title: "Caminhada ao Sol", desc: "Pela manhã para regular o ritmo", icon: Sun },
  ]

  const environmentTips = [
    "Mantenha o quarto entre 18-22°C",
    "Use cortinas blackout para escurecer",
    "Evite telas 1 hora antes de dormir",
    "Use aromaterapia com lavanda",
    "Mantenha o ambiente silencioso",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-2 sm:p-3 rounded-2xl">
                <Moon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Sono Perfeito</h1>
                <p className="text-xs sm:text-sm text-purple-200">Melhore sua qualidade de sono</p>
              </div>
            </div>
            <Badge className="bg-purple-500/20 text-purple-200 border-purple-400/30 hidden sm:flex">
              <TrendingUp className="w-3 h-3 mr-1" />
              Ativo
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-200">Média de Sono</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">7.5h</p>
                </div>
                <Clock className="w-8 h-8 sm:w-10 sm:h-10 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-200">Qualidade</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">85%</p>
                </div>
                <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-200">Sequência</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">12 dias</p>
                </div>
                <Calendar className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-200">Meta Semanal</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">6/7</p>
                </div>
                <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-pink-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="diary" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 bg-white/10 border border-white/20 p-1">
            <TabsTrigger value="diary" className="data-[state=active]:bg-purple-600 text-xs sm:text-sm">
              <BookOpen className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Diário</span>
            </TabsTrigger>
            <TabsTrigger value="routine" className="data-[state=active]:bg-purple-600 text-xs sm:text-sm">
              <Clock className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Rotina</span>
            </TabsTrigger>
            <TabsTrigger value="food" className="data-[state=active]:bg-purple-600 text-xs sm:text-sm">
              <Utensils className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Alimentação</span>
            </TabsTrigger>
            <TabsTrigger value="activities" className="data-[state=active]:bg-purple-600 text-xs sm:text-sm">
              <Activity className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Atividades</span>
            </TabsTrigger>
            <TabsTrigger value="environment" className="data-[state=active]:bg-purple-600 text-xs sm:text-sm">
              <Moon className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Ambiente</span>
            </TabsTrigger>
            <TabsTrigger value="community" className="data-[state=active]:bg-purple-600 text-xs sm:text-sm">
              <Users className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Comunidade</span>
            </TabsTrigger>
          </TabsList>

          {/* Diário de Sono */}
          <TabsContent value="diary" className="space-y-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Registrar Sono de Hoje
                </CardTitle>
                <CardDescription className="text-purple-200">
                  Como foi sua noite de sono?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bedtime" className="text-white">Hora de Dormir</Label>
                    <Input
                      id="bedtime"
                      type="time"
                      value={bedTime}
                      onChange={(e) => setBedTime(e.target.value)}
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="waketime" className="text-white">Hora de Acordar</Label>
                    <Input
                      id="waketime"
                      type="time"
                      value={wakeTime}
                      onChange={(e) => setWakeTime(e.target.value)}
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Qualidade do Sono: {sleepQuality}/5</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setSleepQuality(rating)}
                        className={`flex-1 py-3 rounded-lg transition-all ${
                          sleepQuality >= rating
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'
                            : 'bg-white/5 text-purple-300 hover:bg-white/10'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-white">Observações</Label>
                  <Textarea
                    id="notes"
                    placeholder="Como você se sentiu ao acordar? Teve sonhos? Acordou durante a noite?"
                    value={sleepNotes}
                    onChange={(e) => setSleepNotes(e.target.value)}
                    className="bg-white/5 border-white/20 text-white placeholder:text-purple-300/50 min-h-[100px]"
                  />
                </div>

                <Button
                  onClick={handleAddEntry}
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Salvar Registro
                </Button>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm text-purple-200 mb-2">
                    Tempo de sono: <span className="font-bold text-white">{calculateSleepHours(bedTime, wakeTime)}</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Histórico */}
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Histórico de Sono</CardTitle>
                <CardDescription className="text-purple-200">
                  Seus últimos registros
                </CardDescription>
              </CardHeader>
              <CardContent>
                {sleepEntries.length === 0 ? (
                  <p className="text-center text-purple-300 py-8">
                    Nenhum registro ainda. Comece registrando seu sono acima!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {sleepEntries.map((entry, index) => (
                      <div
                        key={index}
                        className="bg-white/5 p-4 rounded-lg border border-white/10"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <p className="text-white font-semibold">{entry.date}</p>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-6 h-6 rounded ${
                                  i < entry.quality ? 'bg-purple-500' : 'bg-white/10'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-purple-200">
                          {entry.bedTime} - {entry.wakeTime} ({calculateSleepHours(entry.bedTime, entry.wakeTime)})
                        </p>
                        {entry.notes && (
                          <p className="text-sm text-purple-300 mt-2 italic">{entry.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rotina Personalizada */}
          <TabsContent value="routine" className="space-y-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Sua Rotina Ideal</CardTitle>
                <CardDescription className="text-purple-200">
                  Plano personalizado para melhorar seu sono
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-purple-500/30">
                    <Sun className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-semibold">06:00 - Acordar</p>
                      <p className="text-sm text-purple-200">Exponha-se à luz natural por 10-15 minutos</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg">
                    <Activity className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-semibold">07:00 - Exercício Leve</p>
                      <p className="text-sm text-purple-200">Caminhada ou alongamento matinal</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg">
                    <Utensils className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-semibold">19:00 - Jantar Leve</p>
                      <p className="text-sm text-purple-200">Evite refeições pesadas 3h antes de dormir</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg">
                    <Bell className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-semibold">21:00 - Desligar Telas</p>
                      <p className="text-sm text-purple-200">Pare de usar celular, TV e computador</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg">
                    <Heart className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-semibold">21:30 - Relaxamento</p>
                      <p className="text-sm text-purple-200">Meditação, leitura ou banho morno</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-indigo-500/30">
                    <Moon className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-semibold">22:00 - Dormir</p>
                      <p className="text-sm text-purple-200">Ambiente escuro, fresco e silencioso</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700">
                    <Bell className="w-4 h-4 mr-2" />
                    Ativar Lembretes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dicas de Alimentação */}
          <TabsContent value="food" className="space-y-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Alimentos que Ajudam no Sono</CardTitle>
                <CardDescription className="text-purple-200">
                  Opções saudáveis para antes de dormir
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {foodTips.map((food, index) => (
                    <div
                      key={index}
                      className="bg-white/5 p-4 rounded-lg border border-white/10 hover:border-purple-500/50 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-4xl">{food.icon}</span>
                        <div>
                          <h3 className="text-white font-semibold mb-1">{food.title}</h3>
                          <p className="text-sm text-purple-200">{food.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                    ⚠️ Evite Antes de Dormir
                  </h4>
                  <ul className="space-y-1 text-sm text-purple-200">
                    <li>• Cafeína (café, chá preto, refrigerantes)</li>
                    <li>• Álcool (prejudica a qualidade do sono)</li>
                    <li>• Alimentos gordurosos e pesados</li>
                    <li>• Chocolate (contém estimulantes)</li>
                    <li>• Comidas picantes (podem causar desconforto)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Atividades Relaxantes */}
          <TabsContent value="activities" className="space-y-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Atividades para Melhorar o Sono</CardTitle>
                <CardDescription className="text-purple-200">
                  Exercícios e práticas recomendadas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activities.map((activity, index) => {
                    const Icon = activity.icon
                    return (
                      <div
                        key={index}
                        className="bg-white/5 p-5 rounded-lg border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-lg group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-semibold mb-1">{activity.title}</h3>
                            <p className="text-sm text-purple-200">{activity.desc}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-6 space-y-4">
                  <div className="p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-lg">
                    <h4 className="text-white font-semibold mb-3">🧘 Exercício de Respiração 4-7-8</h4>
                    <ol className="space-y-2 text-sm text-purple-200">
                      <li>1. Inspire pelo nariz contando até 4</li>
                      <li>2. Segure a respiração contando até 7</li>
                      <li>3. Expire pela boca contando até 8</li>
                      <li>4. Repita 4 vezes</li>
                    </ol>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg">
                    <h4 className="text-white font-semibold mb-3">🌅 Exposição Solar Matinal</h4>
                    <p className="text-sm text-purple-200">
                      Exponha-se à luz natural por 10-30 minutos logo ao acordar. Isso ajuda a regular seu ritmo circadiano e melhora a qualidade do sono à noite.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ambiente Ideal */}
          <TabsContent value="environment" className="space-y-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Ambiente Perfeito para Dormir</CardTitle>
                <CardDescription className="text-purple-200">
                  Configure seu quarto para o sono ideal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {environmentTips.map((tip, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <p className="text-purple-100">{tip}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-5 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">🌡️</span>
                      </div>
                      <h4 className="text-white font-semibold">Temperatura</h4>
                    </div>
                    <p className="text-sm text-purple-200">
                      O ideal é manter o quarto entre 18-22°C. Ambientes muito quentes ou frios prejudicam o sono.
                    </p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">🌙</span>
                      </div>
                      <h4 className="text-white font-semibold">Iluminação</h4>
                    </div>
                    <p className="text-sm text-purple-200">
                      Escureça completamente o ambiente. Use cortinas blackout e cubra LEDs de aparelhos.
                    </p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">🔇</span>
                      </div>
                      <h4 className="text-white font-semibold">Ruído</h4>
                    </div>
                    <p className="text-sm text-purple-200">
                      Minimize sons externos. Use tampões de ouvido ou ruído branco se necessário.
                    </p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-pink-500/10 to-rose-500/10 border border-pink-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">🌸</span>
                      </div>
                      <h4 className="text-white font-semibold">Aromas</h4>
                    </div>
                    <p className="text-sm text-purple-200">
                      Lavanda, camomila e valeriana têm propriedades relaxantes comprovadas.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Comunidade */}
          <TabsContent value="community" className="space-y-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Comunidade Sono Perfeito</CardTitle>
                <CardDescription className="text-purple-200">
                  Compartilhe experiências e aprenda com outros usuários
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">MR</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-white font-semibold">Maria Rosa</p>
                          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-xs">
                            Ativa há 45 dias
                          </Badge>
                        </div>
                        <p className="text-sm text-purple-200">
                          "Comecei a meditar 10 minutos antes de dormir e minha qualidade de sono melhorou 80%! Recomendo muito a técnica 4-7-8."
                        </p>
                        <div className="flex gap-4 mt-3 text-xs text-purple-300">
                          <button className="hover:text-white transition-colors">❤️ 24 curtidas</button>
                          <button className="hover:text-white transition-colors">💬 5 comentários</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">JS</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-white font-semibold">João Silva</p>
                          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs">
                            Novo membro
                          </Badge>
                        </div>
                        <p className="text-sm text-purple-200">
                          "Alguém tem dicas para quem trabalha em turnos noturnos? Estou tendo dificuldade em manter uma rotina."
                        </p>
                        <div className="flex gap-4 mt-3 text-xs text-purple-300">
                          <button className="hover:text-white transition-colors">❤️ 8 curtidas</button>
                          <button className="hover:text-white transition-colors">💬 12 comentários</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">AC</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-white font-semibold">Ana Costa</p>
                          <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-xs">
                            Top Contribuidor
                          </Badge>
                        </div>
                        <p className="text-sm text-purple-200">
                          "Dica: investi em cortinas blackout e fez TODA a diferença! Meu sono ficou muito mais profundo."
                        </p>
                        <div className="flex gap-4 mt-3 text-xs text-purple-300">
                          <button className="hover:text-white transition-colors">❤️ 42 curtidas</button>
                          <button className="hover:text-white transition-colors">💬 18 comentários</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Compartilhar Sua História
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Tópicos Populares</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-200 border-purple-400/30 cursor-pointer hover:bg-purple-500/30">
                    #meditação
                  </Badge>
                  <Badge className="bg-indigo-500/20 text-indigo-200 border-indigo-400/30 cursor-pointer hover:bg-indigo-500/30">
                    #insônia
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30 cursor-pointer hover:bg-blue-500/30">
                    #rotina
                  </Badge>
                  <Badge className="bg-pink-500/20 text-pink-200 border-pink-400/30 cursor-pointer hover:bg-pink-500/30">
                    #alimentação
                  </Badge>
                  <Badge className="bg-green-500/20 text-green-200 border-green-400/30 cursor-pointer hover:bg-green-500/30">
                    #exercícios
                  </Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-200 border-yellow-400/30 cursor-pointer hover:bg-yellow-500/30">
                    #ambiente
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-purple-200 text-center sm:text-left">
              © 2024 Sono Perfeito - Transforme suas noites, melhore sua vida
            </p>
            <div className="flex gap-4">
              <button className="text-purple-200 hover:text-white transition-colors text-sm">
                Sobre
              </button>
              <button className="text-purple-200 hover:text-white transition-colors text-sm">
                Privacidade
              </button>
              <button className="text-purple-200 hover:text-white transition-colors text-sm">
                Contato
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
