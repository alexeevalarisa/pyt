"use client"

import { useState, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronRight, RotateCcw, CheckCircle2, XCircle } from "lucide-react"

interface QuizOption {
  id: string
  text: string
  isCorrect: boolean
}

interface QuizQuestion {
  id: string
  question: string
  code?: string
  options: QuizOption[]
}

const moduleQuizzes: Record<string, QuizQuestion[]> = {
  output: [
    {
      id: "o1",
      question: "Какая функция используется для вывода текста на экран в Python?",
      options: [
        { id: "a", text: "print()", isCorrect: true },
        { id: "b", text: "output()", isCorrect: false },
        { id: "c", text: "write()", isCorrect: false },
        { id: "d", text: "show()", isCorrect: false },
      ],
    },
    {
      id: "o2",
      question: "Что выведет данный код?",
      code: 'print("Hello", "World")',
      options: [
        { id: "a", text: "HelloWorld", isCorrect: false },
        { id: "b", text: "Hello World", isCorrect: true },
        { id: "c", text: "Hello, World", isCorrect: false },
        { id: "d", text: "Ошибка", isCorrect: false },
      ],
    },
    {
      id: "o3",
      question: "Как вывести текст без перехода на новую строку?",
      options: [
        { id: "a", text: 'print("текст", end="")', isCorrect: true },
        { id: "b", text: 'print("текст", sep="")', isCorrect: false },
        { id: "c", text: 'print("текст", newline=False)', isCorrect: false },
        { id: "d", text: 'print("текст", inline=True)', isCorrect: false },
      ],
    },
    {
      id: "o4",
      question: "Что означает специальный символ \\n в строке?",
      options: [
        { id: "a", text: "Табуляция", isCorrect: false },
        { id: "b", text: "Пробел", isCorrect: false },
        { id: "c", text: "Перенос на новую строку", isCorrect: true },
        { id: "d", text: "Обратный слэш", isCorrect: false },
      ],
    },
    {
      id: "o5",
      question: "Что выведет код print(2 + 3)?",
      code: "print(2 + 3)",
      options: [
        { id: "a", text: "2 + 3", isCorrect: false },
        { id: "b", text: "5", isCorrect: true },
        { id: "c", text: '"5"', isCorrect: false },
        { id: "d", text: "23", isCorrect: false },
      ],
    },
  ],
  variables: [
    {
      id: "v1",
      question: "Как правильно создать переменную с числом 10?",
      options: [
        { id: "a", text: 'x = "10"', isCorrect: false },
        { id: "b", text: "x = 10", isCorrect: true },
        { id: "c", text: "10 = x", isCorrect: false },
        { id: "d", text: "var x = 10", isCorrect: false },
      ],
    },
    {
      id: "v2",
      question: "Что выведет данный код?",
      code: 'x = 5\nx = x + 3\nprint(x)',
      options: [
        { id: "a", text: "5", isCorrect: false },
        { id: "b", text: "3", isCorrect: false },
        { id: "c", text: "8", isCorrect: true },
        { id: "d", text: "53", isCorrect: false },
      ],
    },
    {
      id: "v3",
      question: "Какой тип данных у переменной x = 3.14?",
      options: [
        { id: "a", text: "int", isCorrect: false },
        { id: "b", text: "str", isCorrect: false },
        { id: "c", text: "float", isCorrect: true },
        { id: "d", text: "bool", isCorrect: false },
      ],
    },
    {
      id: "v4",
      question: "Что делает оператор += ?",
      options: [
        { id: "a", text: "Сравнивает значения", isCorrect: false },
        { id: "b", text: "Прибавляет и присваивает", isCorrect: true },
        { id: "c", text: "Только прибавляет", isCorrect: false },
        { id: "d", text: "Проверяет равенство", isCorrect: false },
      ],
    },
    {
      id: "v5",
      question: "Какое имя переменной НЕвалидно в Python?",
      options: [
        { id: "a", text: "my_var", isCorrect: false },
        { id: "b", text: "_private", isCorrect: false },
        { id: "c", text: "2ndValue", isCorrect: true },
        { id: "d", text: "userName", isCorrect: false },
      ],
    },
  ],
  input: [
    {
      id: "i1",
      question: "Какой тип данных возвращает функция input()?",
      options: [
        { id: "a", text: "int (целое число)", isCorrect: false },
        { id: "b", text: "str (строка)", isCorrect: true },
        { id: "c", text: "float (дробное число)", isCorrect: false },
        { id: "d", text: "Зависит от ввода", isCorrect: false },
      ],
    },
    {
      id: "i2",
      question: "Как получить целое число от пользователя?",
      options: [
        { id: "a", text: "input(int)", isCorrect: false },
        { id: "b", text: "int(input())", isCorrect: true },
        { id: "c", text: "input().int()", isCorrect: false },
        { id: "d", text: "integer(input())", isCorrect: false },
      ],
    },
    {
      id: "i3",
      question: "Что произойдёт при выполнении этого кода, если пользователь введёт 'abc'?",
      code: 'x = int(input("Число: "))',
      options: [
        { id: "a", text: "x станет равен 0", isCorrect: false },
        { id: "b", text: "x станет строкой 'abc'", isCorrect: false },
        { id: "c", text: "Возникнет ошибка ValueError", isCorrect: true },
        { id: "d", text: "Программа пропустит эту строку", isCorrect: false },
      ],
    },
    {
      id: "i4",
      question: "Для чего нужен текст в скобках input()?",
      code: 'name = input("Введите имя: ")',
      options: [
        { id: "a", text: "Это значение по умолчанию", isCorrect: false },
        { id: "b", text: "Это подсказка для пользователя", isCorrect: true },
        { id: "c", text: "Это проверка ввода", isCorrect: false },
        { id: "d", text: "Это имя переменной", isCorrect: false },
      ],
    },
    {
      id: "i5",
      question: "Что выведет код, если пользователь введёт 5?",
      code: 'x = input()\nprint(x * 2)',
      options: [
        { id: "a", text: "10", isCorrect: false },
        { id: "b", text: "55", isCorrect: true },
        { id: "c", text: "5 5", isCorrect: false },
        { id: "d", text: "Ошибка", isCorrect: false },
      ],
    },
  ],
  math: [
    {
      id: "m1",
      question: "Чему равно 17 // 5 в Python?",
      options: [
        { id: "a", text: "3.4", isCorrect: false },
        { id: "b", text: "3", isCorrect: true },
        { id: "c", text: "2", isCorrect: false },
        { id: "d", text: "4", isCorrect: false },
      ],
    },
    {
      id: "m2",
      question: "Что такое оператор % в Python?",
      options: [
        { id: "a", text: "Деление", isCorrect: false },
        { id: "b", text: "Процент от числа", isCorrect: false },
        { id: "c", text: "Остаток от деления", isCorrect: true },
        { id: "d", text: "Возведение в степень", isCorrect: false },
      ],
    },
    {
      id: "m3",
      question: "Чему равно 2 ** 3?",
      options: [
        { id: "a", text: "6", isCorrect: false },
        { id: "b", text: "8", isCorrect: true },
        { id: "c", text: "5", isCorrect: false },
        { id: "d", text: "9", isCorrect: false },
      ],
    },
    {
      id: "m4",
      question: "Какой результат выражения 10 / 5?",
      options: [
        { id: "a", text: "2", isCorrect: false },
        { id: "b", text: "2.0", isCorrect: true },
        { id: "c", text: "2.5", isCorrect: false },
        { id: "d", text: "Ошибка", isCorrect: false },
      ],
    },
    {
      id: "m5",
      question: "Как проверить, является ли число чётным?",
      options: [
        { id: "a", text: "n / 2 == 0", isCorrect: false },
        { id: "b", text: "n // 2 == 0", isCorrect: false },
        { id: "c", text: "n % 2 == 0", isCorrect: true },
        { id: "d", text: "n ** 2 == 0", isCorrect: false },
      ],
    },
  ],
  logic: [
    {
      id: "l1",
      question: "Что означает оператор == в Python?",
      options: [
        { id: "a", text: "Присваивание", isCorrect: false },
        { id: "b", text: "Сложение", isCorrect: false },
        { id: "c", text: "Сравнение (равно)", isCorrect: true },
        { id: "d", text: "Умножение", isCorrect: false },
      ],
    },
    {
      id: "l2",
      question: "Что выведет код?",
      code: 'x = 5\nif x > 3:\n    print("A")\nelse:\n    print("B")',
      options: [
        { id: "a", text: "A", isCorrect: true },
        { id: "b", text: "B", isCorrect: false },
        { id: "c", text: "AB", isCorrect: false },
        { id: "d", text: "Ничего", isCorrect: false },
      ],
    },
    {
      id: "l3",
      question: "Что делает оператор and?",
      options: [
        { id: "a", text: "Возвращает True, если хотя бы одно условие True", isCorrect: false },
        { id: "b", text: "Возвращает True, если оба условия True", isCorrect: true },
        { id: "c", text: "Инвертирует условие", isCorrect: false },
        { id: "d", text: "Сравнивает числа", isCorrect: false },
      ],
    },
    {
      id: "l4",
      question: "Когда выполнится блок elif?",
      options: [
        { id: "a", text: "Всегда после if", isCorrect: false },
        { id: "b", text: "Если условие if ложно, а условие elif истинно", isCorrect: true },
        { id: "c", text: "Если условие if истинно", isCorrect: false },
        { id: "d", text: "Никогда не выполняется", isCorrect: false },
      ],
    },
    {
      id: "l5",
      question: "Что выведет код?",
      code: 'x = 10\nif x >= 5 and x <= 15:\n    print("В диапазоне")\nelse:\n    print("Вне диапазона")',
      options: [
        { id: "a", text: "В диапазоне", isCorrect: true },
        { id: "b", text: "Вне диапазона", isCorrect: false },
        { id: "c", text: "True", isCorrect: false },
        { id: "d", text: "Ошибка", isCorrect: false },
      ],
    },
  ],
  loops: [
    {
      id: "lo1",
      question: "Сколько раз выполнится цикл?",
      code: "for i in range(3):\n    print(i)",
      options: [
        { id: "a", text: "2 раза", isCorrect: false },
        { id: "b", text: "3 раза", isCorrect: true },
        { id: "c", text: "4 раза", isCorrect: false },
        { id: "d", text: "Бесконечно", isCorrect: false },
      ],
    },
    {
      id: "lo2",
      question: "Какие значения примет i в цикле for i in range(2, 5)?",
      options: [
        { id: "a", text: "2, 3, 4", isCorrect: true },
        { id: "b", text: "2, 3, 4, 5", isCorrect: false },
        { id: "c", text: "1, 2, 3, 4, 5", isCorrect: false },
        { id: "d", text: "0, 1, 2, 3, 4", isCorrect: false },
      ],
    },
    {
      id: "lo3",
      question: "Что делает оператор break в цикле?",
      options: [
        { id: "a", text: "Пропускает текущую итерацию", isCorrect: false },
        { id: "b", text: "Полностью завершает цикл", isCorrect: true },
        { id: "c", text: "Перезапускает цикл", isCorrect: false },
        { id: "d", text: "Ничего не делает", isCorrect: false },
      ],
    },
    {
      id: "lo4",
      question: "Что делает оператор continue?",
      options: [
        { id: "a", text: "Завершает цикл", isCorrect: false },
        { id: "b", text: "Пропускает оставшийся код и переходит к следующей итерации", isCorrect: true },
        { id: "c", text: "Продолжает выполнение после цикла", isCorrect: false },
        { id: "d", text: "Повторяет текущую итерацию", isCorrect: false },
      ],
    },
    {
      id: "lo5",
      question: "Когда остановится цикл while?",
      code: "i = 1\nwhile i < 5:\n    print(i)\n    i += 1",
      options: [
        { id: "a", text: "Когда i станет 4", isCorrect: false },
        { id: "b", text: "Когда i станет 5", isCorrect: true },
        { id: "c", text: "Никогда (бесконечный цикл)", isCorrect: false },
        { id: "d", text: "После 1 итерации", isCorrect: false },
      ],
    },
  ],
}

interface QuizTabProps {
  moduleId: string
}

export function QuizTab({ moduleId }: QuizTabProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const quizQuestions = moduleQuizzes[moduleId] || moduleQuizzes.output
  const question = quizQuestions[currentQuestion]

  // Reset quiz when module changes
  useEffect(() => {
    setCurrentQuestion(0)
    setSelectedOption(null)
    setShowResult(false)
    setScore(0)
    setIsFinished(false)
  }, [moduleId])

  const handleOptionClick = useCallback(
    (optionId: string) => {
      if (selectedOption) return
      setSelectedOption(optionId)
      setShowResult(true)

      const option = question.options.find((o) => o.id === optionId)
      if (option?.isCorrect) {
        setScore((s) => s + 1)
      }
    },
    [selectedOption, question]
  )

  const handleNext = useCallback(() => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((c) => c + 1)
      setSelectedOption(null)
      setShowResult(false)
    } else {
      setIsFinished(true)
    }
  }, [currentQuestion, quizQuestions.length])

  const handleRestart = useCallback(() => {
    setCurrentQuestion(0)
    setSelectedOption(null)
    setShowResult(false)
    setScore(0)
    setIsFinished(false)
  }, [])

  if (isFinished) {
    return (
      <div className="max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-primary" />
        </div>
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-foreground">
            Тест завершён!
          </h2>
          <p className="text-3xl text-muted-foreground">
            Результат:{" "}
            <span className="text-primary font-semibold">
              {score} из {quizQuestions.length}
            </span>
          </p>
        </div>
        <Button
          onClick={handleRestart}
          size="lg"
          className="text-xl px-8 py-6 h-auto gap-3"
        >
          <RotateCcw className="w-5 h-5" />
          Пройти заново
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Progress indicator */}
      <div className="flex items-center justify-between">
        <span className="text-lg text-muted-foreground">
          Вопрос {currentQuestion + 1} из {quizQuestions.length}
        </span>
        <div className="flex gap-2">
          {quizQuestions.map((_, index) => (
            <div
              key={index}
              className={cn(
                "w-3 h-3 rounded-full transition-colors",
                index === currentQuestion
                  ? "bg-primary"
                  : index < currentQuestion
                    ? "bg-primary/40"
                    : "bg-muted"
              )}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="space-y-6">
        <h2 className="text-4xl font-bold text-foreground leading-tight text-balance">
          {question.question}
        </h2>

        {question.code && (
          <div className="p-6 bg-slate-900 rounded-lg">
            <pre className="text-2xl font-mono text-slate-100 whitespace-pre-wrap">
              {question.code}
            </pre>
          </div>
        )}
      </div>

      {/* Options */}
      <div className="grid gap-4">
        {question.options.map((option) => {
          const isSelected = selectedOption === option.id
          const showCorrect = showResult && option.isCorrect
          const showIncorrect = showResult && isSelected && !option.isCorrect

          return (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              disabled={showResult}
              className={cn(
                "w-full p-6 rounded-xl border-2 text-left transition-all",
                "flex items-center gap-4 text-2xl",
                !showResult && "hover:border-primary/50 hover:bg-muted/30",
                !showResult && "border-border bg-card",
                showCorrect && "border-emerald-500 bg-emerald-500/10",
                showIncorrect && "border-red-500 bg-red-500/10",
                isSelected && !showResult && "border-primary bg-primary/5"
              )}
            >
              <span
                className={cn(
                  "w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-xl",
                  !showResult && "bg-muted text-muted-foreground",
                  showCorrect && "bg-emerald-500 text-white",
                  showIncorrect && "bg-red-500 text-white"
                )}
              >
                {showCorrect ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : showIncorrect ? (
                  <XCircle className="w-6 h-6" />
                ) : (
                  option.id.toUpperCase()
                )}
              </span>
              <span className={cn(
                showCorrect && "text-emerald-600 font-medium",
                showIncorrect && "text-red-600"
              )}>
                {option.text}
              </span>
            </button>
          )
        })}
      </div>

      {/* Next button */}
      {showResult && (
        <div className="flex justify-end pt-4">
          <Button
            onClick={handleNext}
            size="lg"
            className="text-xl px-8 py-6 h-auto gap-2"
          >
            {currentQuestion < quizQuestions.length - 1
              ? "Следующий вопрос"
              : "Завершить тест"}
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      )}
    </div>
  )
}
