"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Play, Loader2 } from "lucide-react"

interface CodeEditorProps {
  initialCode?: string
  buttonText?: string
  onRun?: (code: string) => Promise<string>
  mockOutput?: string
}

export function CodeEditor({
  initialCode = "",
  buttonText = "Запустить код",
  onRun,
  mockOutput = "Hello, World!",
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState("")
  const [isRunning, setIsRunning] = useState(false)

  const handleRun = useCallback(async () => {
    setIsRunning(true)
    setOutput("")

    // Simulate execution delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (onRun) {
      const result = await onRun(code)
      setOutput(result)
    } else {
      // Mock output based on code content
      if (code.includes("print")) {
        const match = code.match(/print\s*\(\s*["'](.+?)["']\s*\)/)
        if (match) {
          setOutput(match[1])
        } else if (code.includes("+") || code.includes("*")) {
          setOutput(mockOutput)
        } else {
          setOutput(mockOutput)
        }
      } else {
        setOutput(mockOutput)
      }
    }

    setIsRunning(false)
  }, [code, onRun, mockOutput])

  return (
    <div className="rounded-lg border border-border overflow-hidden bg-editor-bg">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[oklch(0.22_0.02_260)] border-b border-[oklch(0.3_0.02_260)]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[oklch(0.65_0.2_25)]" />
            <div className="w-3 h-3 rounded-full bg-[oklch(0.75_0.15_85)]" />
            <div className="w-3 h-3 rounded-full bg-[oklch(0.65_0.15_145)]" />
          </div>
          <span className="text-xs text-editor-foreground/60 font-mono ml-2">
            main.py
          </span>
        </div>
        <Button
          onClick={handleRun}
          disabled={isRunning}
          size="sm"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium gap-2"
        >
          {isRunning ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Выполнение...</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              <span>{buttonText}</span>
            </>
          )}
        </Button>
      </div>

      {/* Code Area */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-[oklch(0.15_0.02_260)] flex flex-col items-end pr-3 pt-4 text-editor-foreground/40 font-mono text-sm select-none">
          {code.split("\n").map((_, i) => (
            <div key={i} className="leading-7">
              {i + 1}
            </div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full min-h-[180px] p-4 pl-14 bg-transparent text-editor-foreground font-mono text-lg leading-7 resize-none focus:outline-none"
          placeholder="# Введите код здесь..."
          spellCheck={false}
        />
      </div>

      {/* Terminal Output */}
      <div className="border-t border-[oklch(0.3_0.02_260)]">
        <div className="flex items-center px-4 py-1.5 bg-[oklch(0.14_0.02_260)] border-b border-[oklch(0.25_0.02_260)]">
          <span className="text-xs text-editor-foreground/50 font-mono">
            Вывод
          </span>
        </div>
        <div className="min-h-[80px] p-4 bg-terminal-bg font-mono text-lg">
          {isRunning ? (
            <span className="text-terminal-foreground/60">
              Выполнение кода...
            </span>
          ) : output ? (
            <span className="text-terminal-foreground">{output}</span>
          ) : (
            <span className="text-editor-foreground/30">
              Нажмите &quot;{buttonText}&quot; для выполнения кода
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
