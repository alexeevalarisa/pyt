"use client"

import { useState } from "react"
import { ModuleSidebar } from "@/components/module-sidebar"
import { TheoryTab } from "@/components/theory-tab"
import { PracticeTab } from "@/components/practice-tab"
import { HomeworkTab } from "@/components/homework-tab"
import { QuizTab } from "@/components/quiz-tab"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { BookOpen, Code2, Home, ClipboardCheck } from "lucide-react"

export default function PythonLearningPlatform() {
  const [activeModule, setActiveModule] = useState("output")
  const [activeTab, setActiveTab] = useState("theory")

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar */}
      <ModuleSidebar
        activeModule={activeModule}
        onModuleChange={setActiveModule}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Sticky Header with Tabs */}
        <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="h-12 p-1.5 bg-slate-100 rounded-xl">
              <TabsTrigger
                value="theory"
                className="px-6 h-9 text-base gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-800 text-slate-600"
              >
                <BookOpen className="w-5 h-5" />
                Теория
              </TabsTrigger>
              <TabsTrigger
                value="practice"
                className="px-6 h-9 text-base gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-800 text-slate-600"
              >
                <Code2 className="w-5 h-5" />
                Практика
              </TabsTrigger>
              <TabsTrigger
                value="homework"
                className="px-6 h-9 text-base gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-800 text-slate-600"
              >
                <Home className="w-5 h-5" />
                ДЗ
              </TabsTrigger>
              <TabsTrigger
                value="quiz"
                className="px-6 h-9 text-base gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-800 text-slate-600"
              >
                <ClipboardCheck className="w-5 h-5" />
                Тест
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-slate-50">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsContent value="theory" className="mt-0 h-full">
              <TheoryTab moduleId={activeModule} />
            </TabsContent>

            <TabsContent value="practice" className="mt-0 p-8 lg:p-12">
              <PracticeTab moduleId={activeModule} />
            </TabsContent>

            <TabsContent value="homework" className="mt-0 p-8 lg:p-12">
              <HomeworkTab moduleId={activeModule} />
            </TabsContent>

            <TabsContent value="quiz" className="mt-0 p-8 lg:p-12">
              <QuizTab moduleId={activeModule} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
