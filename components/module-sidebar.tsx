"use client"

import { cn } from "@/lib/utils"
import {
  Terminal,
  Variable,
  Keyboard,
  Calculator,
  GitBranch,
  Repeat,
  type LucideIcon,
} from "lucide-react"

interface Module {
  id: string
  number: number
  title: string
  icon: LucideIcon
  color: string
  bgColor: string
}

const modules: Module[] = [
  { 
    id: "output", 
    number: 1, 
    title: "Вывод данных", 
    icon: Terminal,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10"
  },
  { 
    id: "variables", 
    number: 2, 
    title: "Переменные", 
    icon: Variable,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10"
  },
  { 
    id: "input", 
    number: 3, 
    title: "Ввод данных", 
    icon: Keyboard,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10"
  },
  { 
    id: "math", 
    number: 4, 
    title: "Математика", 
    icon: Calculator,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10"
  },
  { 
    id: "logic", 
    number: 5, 
    title: "Логика", 
    icon: GitBranch,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10"
  },
  { 
    id: "loops", 
    number: 6, 
    title: "Циклы", 
    icon: Repeat,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10"
  },
]

interface ModuleSidebarProps {
  activeModule: string
  onModuleChange: (moduleId: string) => void
}

export function ModuleSidebar({ activeModule, onModuleChange }: ModuleSidebarProps) {
  return (
    <aside className="w-72 h-full bg-slate-50 border-r border-slate-200 flex flex-col">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Python
            </h1>
            <p className="text-sm text-slate-500 font-medium">Основы</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">
          Модули
        </p>
        <ul className="space-y-1.5">
          {modules.map((module) => {
            const Icon = module.icon
            const isActive = activeModule === module.id
            return (
              <li key={module.id}>
                <button
                  onClick={() => onModuleChange(module.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200",
                    isActive
                      ? "bg-white shadow-md shadow-slate-200/50 border-l-4 border-blue-500"
                      : "hover:bg-white/60 border-l-4 border-transparent"
                  )}
                >
                  <span
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-lg transition-all",
                      isActive
                        ? `${module.bgColor} ${module.color}`
                        : "bg-slate-100 text-slate-400"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span 
                    className={cn(
                      "text-base transition-colors",
                      isActive 
                        ? "font-semibold text-slate-800" 
                        : "text-slate-600"
                    )}
                  >
                    {module.title}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>


    </aside>
  )
}
