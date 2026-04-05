"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  description: string
}

interface Level {
  id: string
  title: string
  color: string
  badgeColor: string
  tasks: Task[]
}

interface ModuleHomework {
  [key: string]: Level[]
}

const moduleHomework: ModuleHomework = {
  output: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      tasks: [
        { id: "oh1", title: "Задача 1", description: "Выведите на экран текст: Привет, мир!" },
        { id: "oh2", title: "Задача 2", description: "Выведите на экран своё имя." },
        { id: "oh3", title: "Задача 3", description: "Выведите на экран результат сложения 5 + 3." },
        { id: "oh4", title: "Задача 4", description: "Выведите на экран два слова на одной строке через пробел." },
        { id: "oh5", title: "Задача 5", description: "Выведите на экран число 2025." },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-blue-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      tasks: [
        { id: "oh6", title: "Задача 6", description: "Выведите две строки: первая — ваше имя, вторая — ваша фамилия. Используйте \\n." },
        { id: "oh7", title: "Задача 7", description: "Выведите таблицу: 'Предмет' и 'Оценка' через табуляцию (\\t)." },
        { id: "oh8", title: "Задача 8", description: "Выведите результат: '12 * 5 = 60'. Число 60 должно вычисляться." },
        { id: "oh9", title: "Задача 9", description: "Выведите три числа 10, 20, 30 через пробел на одной строке." },
      ],
    },
  ],
  variables: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      tasks: [
        { id: "vh1", title: "Задача 1", description: "Создайте переменную x = 10 и выведите её значение." },
        { id: "vh2", title: "Задача 2", description: "Создайте переменную name = 'Аня' и выведите её." },
        { id: "vh3", title: "Задача 3", description: "Создайте две переменные a = 5 и b = 3. Выведите их сумму." },
        { id: "vh4", title: "Задача 4", description: "Создайте переменную age = 14 и выведите: 'Мне [age] лет'." },
        { id: "vh5", title: "Задача 5", description: "Создайте переменную price = 100 и увеличьте её на 20. Выведите результат." },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-blue-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      tasks: [
        { id: "vh6", title: "Задача 6", description: "Создайте width = 8 и height = 4. Вычислите и выведите площадь." },
        { id: "vh7", title: "Задача 7", description: "Создайте переменную count = 10. Уменьшите на 3 с помощью -= и выведите." },
        { id: "vh8", title: "Задача 8", description: "Создайте a = 15 и b = 4. Выведите остаток от деления a на b." },
        { id: "vh9", title: "Задача 9", description: "Поменяйте значения a = 1 и b = 2 местами. Выведите: '2 1'." },
      ],
    },
  ],
  input: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      tasks: [
        { id: "ih1", title: "Задача 1", description: "Запросите имя с клавиатуры и выведите: 'Привет, [имя]!'" },
        { id: "ih2", title: "Задача 2", description: "Запросите число и выведите его удвоенное значение." },
        { id: "ih3", title: "Задача 3", description: "Запросите два числа и выведите их сумму." },
        { id: "ih4", title: "Задача 4", description: "Запросите возраст и выведите: 'Тебе [возраст] лет'." },
        { id: "ih5", title: "Задача 5", description: "Запросите имя и возраст. Выведите: '[имя], [возраст] лет'." },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-blue-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      tasks: [
        { id: "ih6", title: "Задача 6", description: "Запросите цену и количество товара. Выведите общую стоимость." },
        { id: "ih7", title: "Задача 7", description: "Запросите три числа и выведите их среднее арифметическое." },
        { id: "ih8", title: "Задача 8", description: "Запросите сторону квадрата и выведите его площадь." },
        { id: "ih9", title: "Задача 9", description: "Запросите число секунд и выведите полные минуты." },
      ],
    },
  ],
  math: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      tasks: [
        { id: "mh1", title: "Задача 1", description: "Вычислите и выведите: 2 в степени 5 (используйте **)." },
        { id: "mh2", title: "Задача 2", description: "Найдите остаток от деления 17 на 5 (используйте %)." },
        { id: "mh3", title: "Задача 3", description: "Вычислите целую часть от деления 23 на 4 (используйте //)." },
        { id: "mh4", title: "Задача 4", description: "Найдите модуль числа -25 (используйте abs)." },
        { id: "mh5", title: "Задача 5", description: "Округлите число 7.6 до целого (используйте round)." },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-blue-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      tasks: [
        { id: "mh6", title: "Задача 6", description: "Вычислите периметр прямоугольника 7 на 3. Формула: 2*(a+b)." },
        { id: "mh7", title: "Задача 7", description: "Найдите максимум из чисел 5, 12, 8 (используйте max)." },
        { id: "mh8", title: "Задача 8", description: "Вычислите: 3 в степени 4. Выведите результат." },
        { id: "mh9", title: "Задача 9", description: "Переведите 150 секунд в минуты и секунды." },
      ],
    },
  ],
  logic: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      tasks: [
        { id: "lh1", title: "Задача 1", description: "Введите число x. Если x > 5, выведите: Больше пяти." },
        { id: "lh2", title: "Задача 2", description: "Введите число x. Если x < 5, выведите: Меньше пяти." },
        { id: "lh3", title: "Задача 3", description: "Введите число x. Если x == 10, выведите: Равно десяти." },
        { id: "lh4", title: "Задача 4", description: "Введите число x. Если x != 5, выведите: Не равно пяти." },
        { id: "lh5", title: "Задача 5", description: "Введите число x. Если x >= 10, выведите: Не меньше 10." },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-blue-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      tasks: [
        { id: "lh6", title: "Задача 6", description: "Введите возраст. Если >= 18, выведите 'Взрослый', иначе 'Ребёнок'." },
        { id: "lh7", title: "Задача 7", description: "Введите число. Если чётное, выведите 'Чётное', иначе 'Нечётное'." },
        { id: "lh8", title: "Задача 8", description: "Введите число. Если > 0: 'Положительное', < 0: 'Отрицательное', иначе: 'Ноль'." },
        { id: "lh9", title: "Задача 9", description: "Введите баллы. Если >= 90: 'Отлично', >= 70: 'Хорошо', иначе: 'Удовлетворительно'." },
      ],
    },
  ],
  loops: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      tasks: [
        { id: "loh1", title: "Задача 1", description: "Выведите числа от 1 до 5, каждое на новой строке." },
        { id: "loh2", title: "Задача 2", description: "Выведите слово 'Привет' 3 раза, каждый раз на новой строке." },
        { id: "loh3", title: "Задача 3", description: "Выведите чётные числа от 2 до 10." },
        { id: "loh4", title: "Задача 4", description: "Вычислите сумму чисел от 1 до 5." },
        { id: "loh5", title: "Задача 5", description: "Выведите числа от 5 до 1 в обратном порядке." },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-blue-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      tasks: [
        { id: "loh6", title: "Задача 6", description: "Выведите таблицу умножения на 2: от '2*1=2' до '2*5=10'." },
        { id: "loh7", title: "Задача 7", description: "Найдите сумму чётных чисел от 1 до 10." },
        { id: "loh8", title: "Задача 8", description: "Выведите квадраты чисел от 1 до 5." },
        { id: "loh9", title: "Задача 9", description: "Выведите числа от 1 до 10, но пропустите 5 (используйте continue)." },
      ],
    },
  ],
}

interface HomeworkTabProps {
  moduleId: string
}

export function HomeworkTab({ moduleId }: HomeworkTabProps) {
  const levels = moduleHomework[moduleId] || []
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set())

  const moduleNames: Record<string, string> = {
    output: "Вывод данных",
    variables: "Переменные",
    input: "Ввод данных",
    math: "Математика",
    logic: "Условия",
    loops: "Циклы"
  }

  const toggleTask = (taskId: string) => {
    const newExpanded = new Set(expandedTasks)
    if (newExpanded.has(taskId)) {
      newExpanded.delete(taskId)
    } else {
      newExpanded.add(taskId)
    }
    setExpandedTasks(newExpanded)
  }

  const totalTasks = levels.reduce((sum, level) => sum + level.tasks.length, 0)

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800">
          Домашнее задание
        </h2>
        <p className="text-xl text-muted-foreground mt-2">
          Тема: {moduleNames[moduleId] || moduleId}
        </p>
        <Badge variant="outline" className="mt-4 text-base px-4 py-1 bg-violet-500/10 text-violet-600 border-violet-500/20">
          {totalTasks} задач
        </Badge>
      </div>

      <div className="space-y-8">
        {levels.map((level) => (
          <div key={level.id}>
            <h3 className={cn("font-semibold text-lg mb-4", level.color)}>
              {level.title}
            </h3>
            <div className="space-y-3">
              {level.tasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Badge 
                        variant="outline" 
                        className={cn("w-24 justify-center text-sm font-medium border", level.badgeColor)}
                      >
                        {task.title}
                      </Badge>
                      <span className="text-gray-800 text-left">
                        {task.description}
                      </span>
                    </div>
                    <ChevronDown 
                      className={cn(
                        "w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4",
                        expandedTasks.has(task.id) && "rotate-180"
                      )} 
                    />
                  </button>
                  {expandedTasks.has(task.id) && (
                    <div className="px-4 pb-4 pt-0 border-t border-gray-100 bg-gray-50">
                      <div className="pt-3 pl-28 text-gray-600 text-sm">
                        Решите эту задачу в Python и проверьте результат.
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-slate-50 rounded-xl border border-slate-200">
        <p className="text-slate-600 text-center">
          Решите задачи в своей среде разработки (IDLE, PyCharm, VS Code) и покажите результат учителю.
        </p>
      </div>
    </div>
  )
}
