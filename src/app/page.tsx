"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Flame, Star, Lock, MessageSquare, Trophy, Zap, Check, Globe, Sparkles, Crown, Shield, ChevronRight, X } from "lucide-react"

type Screen = "home" | "lesson" | "languages" | "plans" | "success" | "subscription" | "limit" | "onboarding"

export default function PolylingoApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [onboardingStep, setOnboardingStep] = useState(1)
  const [isPremium, setIsPremium] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showExerciseResult, setShowExerciseResult] = useState(false)
  const [aiResponse, setAiResponse] = useState("")
  const [isAiResponding, setIsAiResponding] = useState(false)
  const chatInputRef = useRef<HTMLTextAreaElement>(null)

  // Home Screen
  const HomeScreen = () => (
    <div className="space-y-6">
      {/* User Progress */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Seu progresso</p>
              <p className="text-3xl font-bold">1,250 XP</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
              <Flame className="w-5 h-5 text-orange-300" />
              <span className="text-xl font-bold">7</span>
              <span className="text-sm">dias</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Actions */}
      <div className="space-y-3">
        <Button 
          onClick={() => setCurrentScreen("lesson")}
          className="w-full h-16 text-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
        >
          <BookOpen className="w-5 h-5 mr-2" />
          Continuar lição
        </Button>

        <Button 
          onClick={() => setCurrentScreen("lesson")}
          className="w-full h-16 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Conversar com IA
        </Button>

        {!isPremium && (
          <Button 
            onClick={() => setCurrentScreen("plans")}
            className="w-full h-16 text-lg bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
          >
            <Star className="w-5 h-5 mr-2" />
            Seja Premium
          </Button>
        )}
      </div>

      {/* Languages List */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Idiomas disponíveis
          </h3>
          <div className="space-y-2">
            <Button 
              onClick={() => setCurrentScreen("lesson")}
              variant="outline" 
              className="w-full justify-between h-14"
            >
              <span className="flex items-center gap-3">
                <span className="text-2xl">🇬🇧</span>
                <span className="font-semibold">Inglês</span>
              </span>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">FREE</Badge>
            </Button>

            <Button 
              onClick={() => setCurrentScreen("lesson")}
              variant="outline" 
              className="w-full justify-between h-14"
            >
              <span className="flex items-center gap-3">
                <span className="text-2xl">🇪🇸</span>
                <span className="font-semibold">Espanhol</span>
              </span>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">FREE</Badge>
            </Button>

            <Button 
              onClick={() => !isPremium && setCurrentScreen("plans")}
              variant="outline" 
              className="w-full justify-between h-14 opacity-60"
            >
              <span className="flex items-center gap-3">
                <span className="text-2xl">🇫🇷</span>
                <span className="font-semibold">Francês</span>
              </span>
              <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                <Lock className="w-3 h-3 mr-1" />
                PREMIUM
              </Badge>
            </Button>

            <Button 
              onClick={() => !isPremium && setCurrentScreen("plans")}
              variant="outline" 
              className="w-full justify-between h-14 opacity-60"
            >
              <span className="flex items-center gap-3">
                <span className="text-2xl">🇩🇪</span>
                <span className="font-semibold">Alemão</span>
              </span>
              <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                <Lock className="w-3 h-3 mr-1" />
                PREMIUM
              </Badge>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // Lesson Screen
  const LessonScreen = () => {
    const handleAnswerClick = (answer: string) => {
      setSelectedAnswer(answer)
      setShowExerciseResult(true)
    }

    const handleSendMessage = () => {
      const textarea = chatInputRef.current
      if (!textarea || !textarea.value.trim()) return
      
      const message = textarea.value.trim()
      setIsAiResponding(true)
      
      // Simula resposta da IA
      setTimeout(() => {
        setAiResponse("Great! I'm doing well, thank you for asking. How about you?")
        setIsAiResponding(false)
        textarea.value = ""
        textarea.focus()
      }, 1500)
    }

    return (
      <div className="space-y-6">
        <Button 
          onClick={() => setCurrentScreen("home")}
          variant="ghost" 
          className="mb-4"
        >
          ← Voltar
        </Button>

        <div className="text-center">
          <h2 className="text-2xl font-bold">📘 Saudações Básicas</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-2 rounded-full"></div>
        </div>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-2">🎯 Objetivo</h3>
            <p className="text-muted-foreground">Aprender cumprimentos básicos em inglês</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-4">📖 Vocabulário Essencial</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div>
                  <p className="font-semibold">Hello</p>
                  <p className="text-sm text-muted-foreground">Olá</p>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">hə-ˈlō</p>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div>
                  <p className="font-semibold">Good morning</p>
                  <p className="text-sm text-muted-foreground">Bom dia</p>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">gud ˈmȯr-niŋ</p>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div>
                  <p className="font-semibold">Thank you</p>
                  <p className="text-sm text-muted-foreground">Obrigado</p>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">thaŋk-ˈyü</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-4">💬 Frases do Dia</h3>
            <div className="space-y-3">
              <div className="p-3 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20">
                <p className="font-semibold">How are you?</p>
                <p className="text-sm text-muted-foreground">Como você está?</p>
              </div>
              <div className="p-3 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20">
                <p className="font-semibold">Nice to meet you</p>
                <p className="text-sm text-muted-foreground">Prazer em conhecê-lo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-2">🧠 Dica Rápida</h3>
            <p className="text-sm">Use "Good morning" até o meio-dia. Depois, use "Good afternoon" ou "Good evening".</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-4">📝 Exercício</h3>
            <p className="mb-4">Como dizer 'Olá' em inglês?</p>
            <div className="space-y-2">
              <Button 
                variant={selectedAnswer === "Hello" ? "default" : "outline"}
                className={`w-full justify-start ${
                  showExerciseResult && selectedAnswer === "Hello" 
                    ? "bg-green-600 hover:bg-green-700 text-white" 
                    : ""
                }`}
                onClick={() => handleAnswerClick("Hello")}
              >
                {showExerciseResult && selectedAnswer === "Hello" && (
                  <Check className="w-4 h-4 mr-2" />
                )}
                Hello
              </Button>
              <Button 
                variant={selectedAnswer === "Bye" ? "default" : "outline"}
                className={`w-full justify-start ${
                  showExerciseResult && selectedAnswer === "Bye" 
                    ? "bg-red-600 hover:bg-red-700 text-white" 
                    : ""
                }`}
                onClick={() => handleAnswerClick("Bye")}
              >
                {showExerciseResult && selectedAnswer === "Bye" && (
                  <X className="w-4 h-4 mr-2" />
                )}
                Bye
              </Button>
              <Button 
                variant={selectedAnswer === "Thanks" ? "default" : "outline"}
                className={`w-full justify-start ${
                  showExerciseResult && selectedAnswer === "Thanks" 
                    ? "bg-red-600 hover:bg-red-700 text-white" 
                    : ""
                }`}
                onClick={() => handleAnswerClick("Thanks")}
              >
                {showExerciseResult && selectedAnswer === "Thanks" && (
                  <X className="w-4 h-4 mr-2" />
                )}
                Thanks
              </Button>
            </div>
            {showExerciseResult && (
              <div className={`mt-4 p-3 rounded-lg ${
                selectedAnswer === "Hello" 
                  ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200" 
                  : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200"
              }`}>
                {selectedAnswer === "Hello" ? (
                  <p className="font-semibold">✅ Correto! "Hello" significa "Olá" em inglês.</p>
                ) : (
                  <p className="font-semibold">❌ Incorreto. A resposta correta é "Hello".</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-4">🗣 Mini Conversação</h3>
            <div className="space-y-3">
              <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">IA:</p>
                <p className="font-semibold">Hello! How are you today?</p>
              </div>
              
              {aiResponse && (
                <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">IA:</p>
                  <p className="font-semibold">{aiResponse}</p>
                </div>
              )}
              
              <div className="space-y-2">
                <textarea 
                  ref={chatInputRef}
                  placeholder="Digite sua resposta em inglês..."
                  className="w-full min-h-[100px] p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
                <Button 
                  type="button"
                  onClick={handleSendMessage}
                  className="w-full"
                  disabled={isAiResponding}
                >
                  {isAiResponding ? "IA respondendo..." : "Enviar"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="text-center">
              <Trophy className="w-12 h-12 mx-auto mb-3" />
              <h3 className="font-bold text-xl mb-2">🎮 Lição Completa!</h3>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div>
                  <p className="text-2xl font-bold">+50 XP</p>
                  <p className="text-sm opacity-90">Experiência</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">🔥 8</p>
                  <p className="text-sm opacity-90">Dias seguidos</p>
                </div>
              </div>
              <p className="mt-4 text-sm opacity-90">Excelente trabalho! Continue assim! 🌟</p>
            </div>
          </CardContent>
        </Card>

        <Button 
          onClick={() => setCurrentScreen("home")}
          className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
        >
          Voltar ao início
        </Button>
      </div>
    )
  }

  // Languages Screen
  const LanguagesScreen = () => (
    <div className="space-y-6">
      <Button 
        onClick={() => setCurrentScreen("home")}
        variant="ghost" 
        className="mb-4"
      >
        ← Voltar
      </Button>

      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">🌍 Escolha seu idioma</h2>
        <p className="text-muted-foreground">Comece sua jornada de aprendizado</p>
      </div>

      <div className="space-y-3">
        <Card className="border-2 border-green-500 cursor-pointer" onClick={() => setCurrentScreen("lesson")}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🇬🇧</span>
                <div>
                  <p className="font-bold text-lg">Inglês</p>
                  <Badge className="bg-green-100 text-green-700">FREE</Badge>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-500 cursor-pointer" onClick={() => setCurrentScreen("lesson")}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🇪🇸</span>
                <div>
                  <p className="font-bold text-lg">Espanhol</p>
                  <Badge className="bg-green-100 text-green-700">FREE</Badge>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-500 opacity-70 cursor-pointer" onClick={() => !isPremium && setCurrentScreen("plans")}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🇫🇷</span>
                <div>
                  <p className="font-bold text-lg">Francês</p>
                  <Badge className="bg-yellow-100 text-yellow-700">
                    <Lock className="w-3 h-3 mr-1" />
                    PREMIUM
                  </Badge>
                </div>
              </div>
              <Lock className="w-6 h-6 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-500 opacity-70 cursor-pointer" onClick={() => !isPremium && setCurrentScreen("plans")}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🇩🇪</span>
                <div>
                  <p className="font-bold text-lg">Alemão</p>
                  <Badge className="bg-yellow-100 text-yellow-700">
                    <Lock className="w-3 h-3 mr-1" />
                    PREMIUM
                  </Badge>
                </div>
              </div>
              <Lock className="w-6 h-6 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-500 opacity-70 cursor-pointer" onClick={() => !isPremium && setCurrentScreen("plans")}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🇮🇹</span>
                <div>
                  <p className="font-bold text-lg">Italiano</p>
                  <Badge className="bg-yellow-100 text-yellow-700">
                    <Lock className="w-3 h-3 mr-1" />
                    PREMIUM
                  </Badge>
                </div>
              </div>
              <Lock className="w-6 h-6 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {!isPremium && (
        <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
          <CardContent className="pt-6">
            <div className="text-center">
              <Crown className="w-12 h-12 mx-auto mb-3" />
              <h3 className="font-bold text-xl mb-2">Desbloqueie +30 idiomas</h3>
              <p className="text-sm opacity-90 mb-4">Aprenda francês, alemão, italiano, japonês e muito mais!</p>
              <Button 
                onClick={() => setCurrentScreen("plans")}
                className="w-full bg-white text-orange-600 hover:bg-gray-100"
              >
                Ver planos Premium
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )

  // Plans Screen
  const PlansScreen = () => (
    <div className="space-y-6">
      <Button 
        onClick={() => setCurrentScreen("home")}
        variant="ghost" 
        className="mb-4"
      >
        ← Voltar
      </Button>

      <div className="text-center">
        <Star className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
        <h2 className="text-3xl font-bold mb-2">Polylingo Premium</h2>
        <p className="text-muted-foreground">Aprenda mais rápido com recursos ilimitados</p>
      </div>

      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <CardContent className="pt-6">
          <h3 className="font-bold text-lg mb-4">✨ Benefícios Premium</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-semibold">Conversação ilimitada com IA</p>
                <p className="text-sm text-muted-foreground">Pratique sem limites diários</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-semibold">Correção inteligente</p>
                <p className="text-sm text-muted-foreground">Feedback instantâneo e personalizado</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-semibold">+30 idiomas disponíveis</p>
                <p className="text-sm text-muted-foreground">Aprenda quantos quiser</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-semibold">Aprenda até 2x mais rápido</p>
                <p className="text-sm text-muted-foreground">Conteúdo otimizado e personalizado</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-blue-500">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-xl">Premium Mensal</h3>
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div className="mb-4">
            <p className="text-3xl font-bold">R$ 29,90</p>
            <p className="text-sm text-muted-foreground">por mês</p>
          </div>
          <Button 
            onClick={() => {
              setIsPremium(true)
              setCurrentScreen("success")
            }}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700"
          >
            Assinar Mensal
          </Button>
        </CardContent>
      </Card>

      <Card className="border-4 border-green-500 relative">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-green-600 text-white px-4 py-1">MAIS POPULAR</Badge>
        </div>
        <CardContent className="pt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-xl">Premium Anual</h3>
            <Crown className="w-6 h-6 text-green-600" />
          </div>
          <div className="mb-2">
            <p className="text-3xl font-bold">R$ 249,90</p>
            <p className="text-sm text-muted-foreground">por ano</p>
          </div>
          <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-2 rounded-lg mb-4 text-center font-semibold">
            Economize 30%
          </div>
          <Button 
            onClick={() => {
              setIsPremium(true)
              setCurrentScreen("success")
            }}
            className="w-full h-12 bg-green-600 hover:bg-green-700"
          >
            Assinar Anual
          </Button>
        </CardContent>
      </Card>

      <div className="text-center space-y-2 pt-4">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Shield className="w-4 h-4" />
          <p>Pagamento seguro</p>
        </div>
        <p className="text-sm text-muted-foreground">Cancele quando quiser</p>
      </div>
    </div>
  )

  // Success Screen
  const SuccessScreen = () => (
    <div className="space-y-6 text-center py-12">
      <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
        <Check className="w-12 h-12 text-white" />
      </div>
      
      <div>
        <h2 className="text-3xl font-bold mb-3">🎉 Premium ativado com sucesso!</h2>
        <p className="text-lg text-muted-foreground">Agora você tem acesso total ao Polylingo AI</p>
      </div>

      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
        <CardContent className="pt-6">
          <h3 className="font-bold mb-3">✨ Você desbloqueou:</h3>
          <div className="space-y-2 text-left">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <p>Conversação ilimitada com IA</p>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <p>+30 idiomas disponíveis</p>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <p>Correção inteligente</p>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <p>Sem anúncios</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button 
        onClick={() => setCurrentScreen("lesson")}
        className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
      >
        Começar lição Premium
      </Button>

      <Button 
        onClick={() => setCurrentScreen("home")}
        variant="ghost"
      >
        Voltar ao início
      </Button>
    </div>
  )

  // Subscription Screen
  const SubscriptionScreen = () => (
    <div className="space-y-6">
      <Button 
        onClick={() => setCurrentScreen("home")}
        variant="ghost" 
        className="mb-4"
      >
        ← Voltar
      </Button>

      <div className="text-center">
        <Crown className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
        <h2 className="text-2xl font-bold mb-2">Gerenciar Assinatura</h2>
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Plano atual</p>
              <p className="text-xl font-bold">Premium Anual</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge className="bg-green-600 text-white">Ativo</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Próxima renovação</p>
              <p className="font-semibold">15 de janeiro de 2025</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Valor</p>
              <p className="font-semibold">R$ 249,90 / ano</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <h3 className="font-bold mb-3">Benefícios ativos</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-green-600" />
              <p>Conversação ilimitada</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-green-600" />
              <p>+30 idiomas</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-green-600" />
              <p>Correção inteligente</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-green-600" />
              <p>Sem anúncios</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button variant="outline" className="w-full h-12">
          <MessageSquare className="w-4 h-4 mr-2" />
          Falar com suporte
        </Button>
        <Button variant="outline" className="w-full h-12 text-red-600 hover:text-red-700 hover:bg-red-50">
          Cancelar assinatura
        </Button>
      </div>
    </div>
  )

  // Limit Screen
  const LimitScreen = () => (
    <div className="space-y-6 text-center py-12">
      <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
        <Lock className="w-12 h-12 text-white" />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-3">Limite diário atingido</h2>
        <p className="text-muted-foreground">Você atingiu o limite diário do plano gratuito</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground mb-4">Volte amanhã ou desbloqueie acesso ilimitado</p>
          <div className="space-y-2 text-left">
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-yellow-600" />
              <p>Conversação ilimitada</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-yellow-600" />
              <p>+30 idiomas</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-yellow-600" />
              <p>Aprenda 2x mais rápido</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button 
        onClick={() => setCurrentScreen("plans")}
        className="w-full h-14 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
      >
        Desbloquear Premium
      </Button>

      <Button 
        onClick={() => setCurrentScreen("home")}
        variant="ghost"
      >
        Voltar ao início
      </Button>
    </div>
  )

  // Onboarding Screen
  const OnboardingScreen = () => {
    const totalSteps = 4

    return (
      <div className="space-y-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-2">
            {[...Array(totalSteps)].map((_, i) => (
              <div 
                key={i} 
                className={`h-2 w-12 rounded-full ${i < onboardingStep ? 'bg-blue-600' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setCurrentScreen("home")
              setOnboardingStep(1)
            }}
          >
            Pular
          </Button>
        </div>

        {onboardingStep === 1 && (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-3">Bem-vindo ao Polylingo AI!</h2>
              <p className="text-lg text-muted-foreground">Aprenda idiomas de forma simples e eficiente</p>
            </div>
            <Button 
              onClick={() => setOnboardingStep(2)}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Começar
            </Button>
          </div>
        )}

        {onboardingStep === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-3">Qual idioma você quer aprender?</h2>
              <p className="text-muted-foreground">Escolha um para começar</p>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full h-16 justify-start text-lg">
                <span className="text-3xl mr-4">🇬🇧</span>
                Inglês
              </Button>
              <Button variant="outline" className="w-full h-16 justify-start text-lg">
                <span className="text-3xl mr-4">🇪🇸</span>
                Espanhol
              </Button>
              <Button variant="outline" className="w-full h-16 justify-start text-lg">
                <span className="text-3xl mr-4">🇫🇷</span>
                Francês
              </Button>
            </div>
            <Button 
              onClick={() => setOnboardingStep(3)}
              className="w-full h-12"
            >
              Continuar
            </Button>
          </div>
        )}

        {onboardingStep === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-3">Qual seu nível atual?</h2>
              <p className="text-muted-foreground">Seja honesto, vamos personalizar para você</p>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Iniciante</p>
                <p className="text-sm text-muted-foreground">Estou começando do zero</p>
              </Button>
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Intermediário</p>
                <p className="text-sm text-muted-foreground">Já sei o básico</p>
              </Button>
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Avançado</p>
                <p className="text-sm text-muted-foreground">Quero aperfeiçoar</p>
              </Button>
            </div>
            <Button 
              onClick={() => setOnboardingStep(4)}
              className="w-full h-12"
            >
              Continuar
            </Button>
          </div>
        )}

        {onboardingStep === 4 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-3">Qual seu objetivo?</h2>
              <p className="text-muted-foreground">Vamos criar um plano personalizado</p>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Viagem</p>
                <p className="text-sm text-muted-foreground">Quero me comunicar em viagens</p>
              </Button>
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Trabalho</p>
                <p className="text-sm text-muted-foreground">Preciso para minha carreira</p>
              </Button>
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Estudos</p>
                <p className="text-sm text-muted-foreground">Vou estudar no exterior</p>
              </Button>
              <Button variant="outline" className="w-full h-16 text-left flex-col items-start">
                <p className="font-bold">Hobby</p>
                <p className="text-sm text-muted-foreground">Aprender por diversão</p>
              </Button>
            </div>

            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-2 border-yellow-500">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-4">
                  <Crown className="w-6 h-6 text-yellow-600 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Acelere seu aprendizado</h3>
                    <p className="text-sm text-muted-foreground">Aprenda 2x mais rápido com Premium</p>
                  </div>
                </div>
                <Button 
                  onClick={() => setCurrentScreen("plans")}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                >
                  Ver planos Premium
                </Button>
              </CardContent>
            </Card>

            <Button 
              onClick={() => {
                setCurrentScreen("home")
                setOnboardingStep(1)
              }}
              variant="outline"
              className="w-full h-12"
            >
              Começar com plano gratuito
            </Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/30 dark:to-blue-900/30">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setCurrentScreen("home")}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Polylingo AI
                </h1>
              </div>
            </div>
            {isPremium && (
              <Button 
                onClick={() => setCurrentScreen("subscription")}
                variant="ghost" 
                size="sm"
                className="text-yellow-600"
              >
                <Crown className="w-4 h-4 mr-1" />
                Premium
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-2xl">
        {currentScreen === "home" && <HomeScreen />}
        {currentScreen === "lesson" && <LessonScreen />}
        {currentScreen === "languages" && <LanguagesScreen />}
        {currentScreen === "plans" && <PlansScreen />}
        {currentScreen === "success" && <SuccessScreen />}
        {currentScreen === "subscription" && <SubscriptionScreen />}
        {currentScreen === "limit" && <LimitScreen />}
        {currentScreen === "onboarding" && <OnboardingScreen />}
      </main>

      {/* Bottom Navigation */}
      {currentScreen === "home" && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t">
          <div className="container mx-auto px-4 py-3 max-w-2xl">
            <div className="flex justify-around">
              <Button 
                variant="ghost" 
                className="flex-col h-auto py-2"
                onClick={() => setCurrentScreen("home")}
              >
                <BookOpen className="w-5 h-5 mb-1" />
                <span className="text-xs">Aprender</span>
              </Button>
              <Button 
                variant="ghost" 
                className="flex-col h-auto py-2"
                onClick={() => setCurrentScreen("languages")}
              >
                <Globe className="w-5 h-5 mb-1" />
                <span className="text-xs">Idiomas</span>
              </Button>
              <Button 
                variant="ghost" 
                className="flex-col h-auto py-2"
                onClick={() => setCurrentScreen(isPremium ? "subscription" : "plans")}
              >
                <Star className="w-5 h-5 mb-1" />
                <span className="text-xs">Premium</span>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </div>
  )
}
