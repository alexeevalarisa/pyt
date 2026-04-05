"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Lightbulb, BookOpen, Code2, CheckCircle } from "lucide-react"

interface CodeExplanation {
  line: string
  explanation: string
}

interface CodeExample {
  description: string
  code: string
  output: string
  explanations?: CodeExplanation[]
}

interface ExampleTask {
  description: string
  code: string
  output: string
}

interface Slide {
  title: string
  content: string[]
  rule?: string
  codeExample?: CodeExample
  exampleTask?: ExampleTask
  note?: string
}

// Token types for syntax highlighting
type TokenType = 'keyword' | 'string' | 'number' | 'operator' | 'comment' | 'text' | 'paren'

interface Token {
  type: TokenType
  value: string
}

// Syntax highlighting component for code - renders proper JSX elements
function SyntaxHighlightedCode({ code }: { code: string }) {
  const tokenize = (text: string): Token[] => {
    const tokens: Token[] = []
    const keywords = ['print', 'input', 'int', 'str', 'float', 'bool', 'if', 'else', 'elif', 'for', 'while', 'in', 'range', 'True', 'False', 'and', 'or', 'not', 'def', 'return', 'type', 'len']
    
    let i = 0
    while (i < text.length) {
      // Check for comments
      if (text[i] === '#') {
        let comment = ''
        while (i < text.length && text[i] !== '\n') {
          comment += text[i]
          i++
        }
        tokens.push({ type: 'comment', value: comment })
        continue
      }
      
      // Check for strings
      if (text[i] === '"' || text[i] === "'") {
        const quote = text[i]
        let str = quote
        i++
        while (i < text.length && text[i] !== quote) {
          if (text[i] === '\\' && i + 1 < text.length) {
            str += text[i] + text[i + 1]
            i += 2
          } else {
            str += text[i]
            i++
          }
        }
        if (i < text.length) {
          str += text[i]
          i++
        }
        tokens.push({ type: 'string', value: str })
        continue
      }
      
      // Check for numbers
      if (/\d/.test(text[i])) {
        let num = ''
        while (i < text.length && /[\d.]/.test(text[i])) {
          num += text[i]
          i++
        }
        tokens.push({ type: 'number', value: num })
        continue
      }
      
      // Check for operators
      if (/[+\-*/%=<>!]/.test(text[i])) {
        let op = ''
        while (i < text.length && /[+\-*/%=<>!]/.test(text[i])) {
          op += text[i]
          i++
        }
        tokens.push({ type: 'operator', value: op })
        continue
      }
      
      // Check for parentheses and brackets
      if (/[()[\]{}]/.test(text[i])) {
        tokens.push({ type: 'paren', value: text[i] })
        i++
        continue
      }
      
      // Check for words (keywords or identifiers)
      if (/[a-zA-Z_]/.test(text[i])) {
        let word = ''
        while (i < text.length && /[a-zA-Z_0-9]/.test(text[i])) {
          word += text[i]
          i++
        }
        if (keywords.includes(word)) {
          tokens.push({ type: 'keyword', value: word })
        } else {
          tokens.push({ type: 'text', value: word })
        }
        continue
      }
      
      // Everything else (whitespace, punctuation)
      tokens.push({ type: 'text', value: text[i] })
      i++
    }
    
    return tokens
  }
  
  const getTokenStyle = (type: TokenType): string => {
    switch (type) {
      case 'keyword': return 'text-blue-400 font-medium'
      case 'string': return 'text-emerald-400'
      case 'number': return 'text-orange-400'
      case 'operator': return 'text-pink-400'
      case 'comment': return 'text-slate-500 italic'
      case 'paren': return 'text-yellow-300'
      default: return 'text-slate-100'
    }
  }
  
  const tokens = tokenize(code)
  
  return (
    <code className="text-slate-100">
      {tokens.map((token, idx) => (
        <span key={idx} className={getTokenStyle(token.type)}>
          {token.value}
        </span>
      ))}
    </code>
  )
}

interface TheoryTabProps {
  moduleId: string
}

const moduleSlides: Record<string, Slide[]> = {
  output: [
    {
      title: "Введение в функцию print()",
      content: [
        "Функция print() — это основной способ вывода информации на экран в Python.",
        "Когда мы пишем программу, мы хотим видеть результат её работы. Именно для этого используется print().",
        "Всё, что находится в скобках функции print(), будет выведено в консоль (терминал).",
        "После вывода Python автоматически переходит на новую строку."
      ],
      rule: "print(что_вывести) — выводит данные на экран",
      codeExample: {
        description: "Простой вывод текста",
        code: 'print("Привет, мир!")',
        output: "Привет, мир!",
        explanations: [
          { line: "print(...)", explanation: "Функция вывода — показывает данные на экране." },
          { line: '"Привет, мир!"', explanation: "Текст в кавычках — строка для вывода." }
        ]
      }
    },
    {
      title: "Вывод текста (строк)",
      content: [
        "Текст в программировании называется строкой (string).",
        "Строки обязательно заключаются в кавычки — одинарные ' ' или двойные \" \".",
        "Python воспринимает оба вида кавычек одинаково, но внутри программы лучше использовать один стиль.",
        "Без кавычек Python подумает, что это имя переменной, и выдаст ошибку."
      ],
      rule: "Текст (строка) = символы в кавычках: \"текст\" или 'текст'",
      codeExample: {
        description: "Разные способы записи строк",
        code: 'print("Привет!")\nprint(\'Привет!\')\nprint("Он сказал: \'Да\'")',
        output: "Привет!\nПривет!\nОн сказал: 'Да'",
        explanations: [
          { line: '"..."', explanation: "Двойные кавычки — стандартный способ записи строки." },
          { line: "'...'", explanation: "Одинарные кавычки — работают так же." },
          { line: '"...\'...\'..."', explanation: "Внутри двойных можно использовать одинарные." }
        ]
      },
      exampleTask: {
        description: "Выведите на экран фразу: Я изучаю Python",
        code: 'print("Я изучаю Python")',
        output: "Я изучаю Python"
      }
    },
    {
      title: "Вывод чисел",
      content: [
        "Числа в Python записываются БЕЗ кавычек.",
        "Целые числа (integers): 42, -10, 0, 1000000",
        "Дробные числа (float): 3.14, -0.5, 100.0 — используется точка, не запятая!",
        "Если число в кавычках — это уже не число, а текст (строка)."
      ],
      rule: "Числа пишутся без кавычек: 42, 3.14, -100",
      codeExample: {
        description: "Вывод разных типов чисел",
        code: "print(42)\nprint(3.14)\nprint(-100)",
        output: "42\n3.14\n-100",
        explanations: [
          { line: "42", explanation: "Целое число — без точки." },
          { line: "3.14", explanation: "Дробное число — разделитель точка, не запятая!" },
          { line: "-100", explanation: "Отрицательное число — знак минус перед числом." }
        ]
      },
      exampleTask: {
        description: "Выведите число 2024",
        code: "print(2024)",
        output: "2024"
      }
    },
    {
      title: "Вывод нескольких значений",
      content: [
        "В одном print() можно вывести сразу несколько значений.",
        "Для этого перечислите их через запятую.",
        "Python автоматически вставит пробел между значениями.",
        "Можно смешивать текст и числа в одном print()."
      ],
      rule: "print(значение1, значение2, значение3) — выводит всё через пробел",
      codeExample: {
        description: "Вывод нескольких элементов",
        code: 'print("Мне", 14, "лет")\nprint("Ответ:", 5 + 3)',
        output: "Мне 14 лет\nОтвет: 8",
        explanations: [
          { line: "..., 14, ...", explanation: "Значения через запятую — между ними будет пробел." },
          { line: "5 + 3", explanation: "Выражения вычисляются перед выводом." }
        ]
      },
      exampleTask: {
        description: "Выведите: Сумма 10 и 5 равна 15",
        code: 'print("Сумма", 10, "и", 5, "равна", 10 + 5)',
        output: "Сумма 10 и 5 равна 15"
      }
    },
    {
      title: "Вычисления внутри print()",
      content: [
        "Python может вычислять выражения прямо внутри print().",
        "Сначала вычисляется результат, потом он выводится.",
        "Поддерживаются все математические операции: +, -, *, /, и другие.",
        "Это удобно для быстрой проверки вычислений."
      ],
      rule: "print(выражение) — сначала вычисляет, потом выводит результат",
      codeExample: {
        description: "Вычисления в print()",
        code: "print(2 + 2)\nprint(10 * 5)\nprint(100 / 4)",
        output: "4\n50\n25.0",
        explanations: [
          { line: "2 + 2", explanation: "Сложение — результат 4." },
          { line: "10 * 5", explanation: "Умножение — результат 50." },
          { line: "100 / 4", explanation: "Деление — всегда даёт дробное число (float)." }
        ]
      },
      exampleTask: {
        description: "Выведите результат умножения 7 на 8",
        code: "print(7 * 8)",
        output: "56"
      }
    },
    {
      title: "Специальные символы",
      content: [
        "Некоторые символы нельзя просто так написать в строке.",
        "Для них используются специальные комбинации с обратным слэшем \\.",
        "\\n — перенос на новую строку (n от слова 'new line').",
        "\\t — табуляция (большой отступ, как клавиша Tab)."
      ],
      rule: "\\n — новая строка, \\t — табуляция",
      codeExample: {
        description: "Использование специальных символов",
        code: 'print("Строка 1\\nСтрока 2")\nprint("Имя:\\tАлексей")',
        output: "Строка 1\nСтрока 2\nИмя:\tАлексей",
        explanations: [
          { line: "\\n", explanation: "Переход на новую строку внутри текста." },
          { line: "\\t", explanation: "Табуляция — большой отступ." }
        ]
      },
      exampleTask: {
        description: "Выведите слова 'Привет' и 'Мир' на разных строках одним print()",
        code: 'print("Привет\\nМир")',
        output: "Привет\nМир"
      }
    },
    {
      title: "Несколько команд print()",
      content: [
        "В программе может быть много команд print() подряд.",
        "Они выполняются по порядку — сверху вниз.",
        "Каждый print() выводит данные и переходит на новую строку.",
        "Пустой print() без аргументов выводит просто пустую строку."
      ],
      rule: "Каждый print() = новая строка вывода",
      codeExample: {
        description: "Несколько print() подряд",
        code: 'print("Первая строка")\nprint("Вторая строка")\nprint()\nprint("После отступа")',
        output: "Первая строка\nВторая строка\n\nПосле отступа",
        explanations: [
          { line: "print(...)", explanation: "Каждый print() выводит текст и переходит на новую строку." },
          { line: "print()", explanation: "Пустой print() — просто пустая строка." }
        ]
      },
      exampleTask: {
        description: "Выведите три строки: ваше имя, возраст, город",
        code: 'print("Алексей")\nprint(14)\nprint("Москва")',
        output: "Алексей\n14\nМосква"
      }
    },
    {
      title: "Параметр sep",
      content: [
        "По умолчанию print() разделяет значения пробелом.",
        "Параметр sep (separator) позволяет изменить разделитель.",
        "sep='' — без разделителя (слитно).",
        "sep='-' — разделитель дефис, sep='\\n' — каждое значение на новой строке."
      ],
      rule: "print(a, b, c, sep='разделитель')",
      codeExample: {
        description: "Изменение разделителя",
        code: 'print("А", "Б", "В", sep="")\nprint("А", "Б", "В", sep="-")\nprint(1, 2, 3, sep=" + ")',
        output: "АБВ\nА-Б-В\n1 + 2 + 3",
        explanations: [
          { line: 'sep=""', explanation: "Пустой разделитель — всё слитно." },
          { line: 'sep="-"', explanation: "Дефис между значениями." },
          { line: 'sep=" + "', explanation: "Можно использовать любую строку как разделитель." }
        ]
      },
      exampleTask: {
        description: "Выведите числа 1, 2, 3 через за����ятую с пробелом",
        code: 'print(1, 2, 3, sep=", ")',
        output: "1, 2, 3"
      }
    },
    {
      title: "Параметр end",
      content: [
        "По умолчанию после print() происходит переход на новую строку.",
        "Параметр end позволяет изменить это пов��������де��и��.",
        "end='' — не переходить на новую строку.",
        "end=' ' — после вывода поставить пробел вместо переноса."
      ],
      rule: "print(текст, end='что_поставить_в_конце')",
      codeExample: {
        description: "Изменение окончания строки",
        code: 'print("Привет", end=" ")\nprint("мир!")',
        output: "Привет мир!",
        explanations: [
          { line: 'end=" "', explanation: "После вывода ставит пробел вместо перехода на новую строку." },
          { line: 'end=""', explanation: "Ничего не ставит — следующий print() продолжит на той же строке." }
        ]
      },
      exampleTask: {
        description: "Выведите 'Hello' и 'World' на одной строке через пробел, используя два print()",
        code: 'print("Hello", end=" ")\nprint("World")',
        output: "Hello World"
      }
    },
    {
      title: "Практические советы",
      content: [
        "print() — главный инструмент для отладки программ.",
        "Если что-то не работает — выводите значения переменных, чтобы понять, что происходит.",
        "Используйте понятные подписи: print('x =', x) лучше, чем просто print(x).",
        "Комментируйте свой код с помощью # — это поможет не забыть, что делает каждая строка."
      ],
      note: "Хороший программист часто использует print() для проверки своего кода!",
      codeExample: {
        description: "Отладка с помощью print()",
        code: 'a = 10\nb = 20\nprint("a =", a)\nprint("b =", b)\nprint("Сумма:", a + b)',
        output: "a = 10\nb = 20\nСумма: 30",
        explanations: [
          { line: "a = 10", explanation: "Создаём переменную a со значением 10." },
          { line: 'print("a =", a)', explanation: "Выводим подпись и значение для проверки." }
        ]
      },
      exampleTask: {
        description: "Вычислите и выведите периметр прямоугольника со сторонами 5 и 8",
        code: "print((5 + 8) * 2)",
        output: "26"
      }
    }
  ],
  variables: [
    {
      title: "Что такое переменная?",
      content: [
        "Переменная — это именованное место в памяти компьютера для хранения данных.",
        "Представьте коробку с наклейкой-именем: имя — это название переменной, содержимое — её значение.",
        "Переменные нужны, чтобы сохранять результаты вычислений и работать с данными.",
        "Значение переменной можно использовать многократно, не вводя его заново."
      ],
      rule: "Переменная = имя + значение (данные в памяти)",
      codeExample: {
        description: "Создание первой переменной",
        code: 'name = "Алексей"\nprint(name)',
        output: "Алексей",
        explanations: [
          { line: "name = ...", explanation: "Создаём переменную name и записываем в неё значение." },
          { line: "print(name)", explanation: "Выводим содержимое переменной (без кавычек!)." }
        ]
      }
    },
    {
      title: "Создание переменной (присваивание)",
      content: [
        "Для создания переменной используется оператор присваивания =.",
        "Слева от = пишется имя переменной, справа — значение.",
        "Это НЕ математическое равенство! Это команда 'положить значение в переменную'.",
        "Сначала вычисляется правая часть, потом результат сохраняется в переменную."
      ],
      rule: "имя_переменной = значение",
      codeExample: {
        description: "Разные способы присваивания",
        code: "age = 14\nresult = 10 + 5\nprint(age, result)",
        output: "14 15",
        explanations: [
          { line: "age = 14", explanation: "Создаём переменную age, записываем число 14." },
          { line: "result = 10 + 5", explanation: "Сначала вычисляется 10+5=15, потом записывается в result." }
        ]
      },
      exampleTask: {
        description: "Создайте переменную x со значением 100 и выведите её",
        code: "x = 100\nprint(x)",
        output: "100"
      }
    },
    {
      title: "Правила именования переменных",
      content: [
        "Имя может содержать буквы (a-z, A-Z), цифры (0-9) и знак подчёркивания _.",
        "Имя НЕ может начинаться с цифры (2name — ошибка!).",
        "Имя НЕ может содержать пробелы (user name — ошибка!).",
        "Python различает регистр: name, Name и NAME — это три разные переменные!"
      ],
      rule: "Буквы, цифры, _ | Не начинать с цифры | Без пробелов",
      codeExample: {
        description: "Правильные имена переменных",
        code: "user_name = 'Катя'\nage2 = 15\nfirstName = 'Иван'\nprint(user_name, age2, firstName)",
        output: "Катя 15 Иван",
        explanations: [
          { line: "user_name", explanation: "Правильно: буквы и подчёркивание (snake_case)." },
          { line: "age2", explanation: "Правильно: цифра не в начале." },
          { line: "firstName", explanation: "Правильно: camelCase стиль." }
        ]
      },
      note: "Используйте понятные имена: price лучше, чем p; user_age лучше, чем x."
    },
    {
      title: "Типы данных",
      content: [
        "В Python данные имеют разные типы. Тип определяет, какие операции можно делать.",
        "str (string) — строка, текст в кавычках: 'Привет', \"Мир\"",
        "int (integer) — целое число: 42, -10, 0",
        "float — дробное число: 3.14, -0.5, 100.0",
        "bool (boolean) — логический тип: True или False"
      ],
      rule: "str = текст | int = целое | float = дробное | bool = True/False",
      codeExample: {
        description: "Примеры разных типов",
        code: 'text = "Привет"\ncount = 42\nprice = 19.99\nis_student = True\nprint(text, count, price, is_student)',
        output: "Привет 42 19.99 True",
        explanations: [
          { line: '"Привет"', explanation: "str — строка (текст в кавычках)." },
          { line: "42", explanation: "int — целое число (без точки)." },
          { line: "19.99", explanation: "float — дробное число (с точкой)." },
          { line: "True", explanation: "bool — логическое значение (True или False)." }
        ]
      },
      exampleTask: {
        description: "Создайте переменные: name (строка), age (целое), height (дробное) и выведите их",
        code: 'name = "Анна"\nage = 16\nheight = 1.65\nprint(name)\nprint(age)\nprint(height)',
        output: "Анна\n16\n1.65"
      }
    },
    {
      title: "Функция type()",
      content: [
        "Функция type() показывает тип данных переменной или значения.",
        "Это полезно для проверки, с каким типом вы работаете.",
        "Результат выводится в формате <class 'тип'>.",
        "Знание типа помогает избежать ошибок при операциях."
      ],
      rule: "type(переменная) — возвращает тип данных",
      codeExample: {
        description: "Проверка типов",
        code: 'x = 42\ny = "Привет"\nz = 3.14\nprint(type(x))\nprint(type(y))\nprint(type(z))',
        output: "<class 'int'>\n<class 'str'>\n<class 'float'>",
        explanations: [
          { line: "type(x)", explanation: "Возвращает <class 'int'> — целое число." },
          { line: "type(y)", explanation: "Возвращает <class 'str'> — строка." },
          { line: "type(z)", explanation: "Возвращает <class 'float'> — дробное ��исл��." }
        ]
      }
    },
    {
      title: "Изменение значения переменной",
      content: [
        "Значение переменной можно изменить в любой момент.",
        "Новое значение заменяет старое — старое значение теряется.",
        "Переменная 'переменная' именно потому, что может меняться.",
        "Можно даже изменить тип: сначала число, потом строка (но это плохая практика)."
      ],
      rule: "Новое присваивание = новое значение (старое пропадает)",
      codeExample: {
        description: "Изменение значения",
        code: "score = 0\nprint(score)\nscore = 10\nprint(score)\nscore = score + 5\nprint(score)",
        output: "0\n10\n15",
        explanations: [
          { line: "score = 0", explanation: "Начальное значение score — 0." },
          { line: "score = 10", explanation: "Меняем значение на 10. Старое (0) пропало." },
          { line: "score = score + 5", explanation: "Берём текущее (10), прибавляем 5, записываем обратно (15)." }
        ]
      },
      exampleTask: {
        description: "Создайте переменную n = 5, увеличьте её на 10 и выведите результат",
        code: "n = 5\nn = n + 10\nprint(n)",
        output: "15"
      }
    },
    {
      title: "Операции с переменными",
      content: [
        "Переменные можно использовать в выражениях так же, как числа.",
        "При вычислении Python подставляет текущее значение переменной.",
        "Результат можно сохранить в новую переменную или в существующую.",
        "Строки тоже можно 'складывать' — это называется конкатенация."
      ],
      rule: "Переменные в выражениях работают как их значения",
      codeExample: {
        description: "Вычисления с переменными",
        code: 'a = 10\nb = 3\nprint(a + b)\nprint(a * b)\nfirst = "Привет"\nsecond = " мир"\nprint(first + second)',
        output: "13\n30\nПривет мир",
        explanations: [
          { line: "a + b", explanation: "Сложение: 10 + 3 = 13." },
          { line: "a * b", explanation: "Умножение: 10 * 3 = 30." },
          { line: "first + second", explanation: "Конкатенация строк: 'Привет' + ' мир'." }
        ]
      },
      exampleTask: {
        description: "Даны a = 7 и b = 3. Выведите их произведение.",
        code: "a = 7\nb = 3\nprint(a * b)",
        output: "21"
      }
    },
    {
      title: "Сокращённые операторы",
      content: [
        "Часто нужно изменить переменную на основе её текущего значения.",
        "+= прибавляет к переменной: x += 5 это x = x + 5",
        "-= вычитает: x -= 3 это x = x - 3",
        "*= и /= работают аналогично для умножения и деления."
      ],
      rule: "+= | -= | *= | /= — сокращённое изменение переменной",
      codeExample: {
        description: "Сокращённые операторы",
        code: "x = 10\nx += 5\nprint(x)\nx -= 3\nprint(x)\nx *= 2\nprint(x)",
        output: "15\n12\n24",
        explanations: [
          { line: "x += 5", explanation: "x = x + 5 = 15." },
          { line: "x -= 3", explanation: "x = x - 3 = 12." },
          { line: "x *= 2", explanation: "x = x * 2 = 24." }
        ]
      },
      exampleTask: {
        description: "Дано n = 100. Уменьшите его на 30 с помощью -= и выведите",
        code: "n = 100\nn -= 30\nprint(n)",
        output: "70"
      }
    },
    {
      title: "Множественное присваивание",
      content: [
        "Python позволяет создать несколько переменных в одной строке.",
        "a, b = 1, 2 — присваивает 1 в a и 2 в b одновременно.",
        "Можно присвоить одно значение нескольким переменным: a = b = c = 0.",
        "Удобный способ поменять значения местами: a, b = b, a."
      ],
      rule: "a, b = значение1, значение2 — множественное присваивание",
      codeExample: {
        description: "Множественное присваивание",
        code: "x, y = 5, 10\nprint(x, y)\nx, y = y, x\nprint(x, y)",
        output: "5 10\n10 5",
        explanations: [
          { line: "x, y = 5, 10", explanation: "x = 5 и y = 10 одновременно." },
          { line: "x, y = y, x", explanation: "Меняем местами: теперь x = 10, y = 5." }
        ]
      },
      exampleTask: {
        description: "Создайте переменные a = 3 и b = 7 в одной строке, выведите их сумму",
        code: "a, b = 3, 7\nprint(a + b)",
        output: "10"
      }
    },
    {
      title: "Преобразование типов",
      content: [
        "Иногда нужно преобразовать данные из одного типа в другой.",
        "int() — преобразует в целое число: int('42') ��� 42, int(3.7) → 3",
        "float() — преобразует в дробное: float('3.14') �� 3.14, float(5) → 5.0",
        "str() — преобразует в строку: str(42) → '42', str(3.14) → '3.14'"
      ],
      rule: "int(), float(), str() — функции преобразования типов",
      codeExample: {
        description: "Преобразование типов",
        code: 'text = "42"\nnumber = int(text)\nprint(number + 8)\npi = 3.14159\nwhole = int(pi)\nprint(whole)',
        output: "50\n3",
        explanations: [
          { line: "int(text)", explanation: "Преобразуем строку '42' в число 42." },
          { line: "number + 8", explanation: "Теперь можно считать: 42 + 8 = 50." },
          { line: "int(pi)", explanation: "Отбрасываем дробную часть: 3.14159 → 3." }
        ]
      },
      note: "При преобразовании int() отбрасывает дробную часть, а не округляет!"
    }
  ],
  input: [
    {
      title: "Функция input()",
      content: [
        "Функция input() позволяет получить данные от пользователя.",
        "При вызове input() программа останавливается и ждёт ввода.",
        "Пользователь вводит текст и нажимает Enter.",
        "Введённые данные можно сохранить в переменную для дальнейшего использования."
      ],
      rule: "переменная = input() — получает ввод от пользователя",
      codeExample: {
        description: "Базовый ввод данных",
        code: "data = input()\nprint(data)",
        output: "Привет",
        explanations: [
          { line: "input()", explanation: "Программа ждёт ввода от пользователя." },
          { line: "print(data)", explanation: "Выводит то, что ввёл пользователь." }
        ]
      }
    },
    {
      title: "input() с подсказкой",
      content: [
        "В скобках input() можно написать текст-подсказку.",
        "Этот текст выводится перед тем, как программа начнёт ждать ввода.",
        "Подсказка помогает пользователю понять, что именно нужно ввести.",
        "Добавляйте пробел в конце подсказки для красоты: 'Имя: '."
      ],
      rule: "input('подсказка') — выводит подсказку перед вводом",
      codeExample: {
        description: "Input с подсказкой",
        code: 'name = input("Имя: ")\nprint("Привет,", name)',
        output: "Привет, Алексей",
        explanations: [
          { line: '"Имя: "', explanation: "Подсказка — выводится перед ожиданием ввода." },
          { line: "name", explanation: "Переменная хранит введённое значение." }
        ]
      },
      exampleTask: {
        description: "Спросите имя пользователя и поприветствуйте его",
        code: 'name = input("Имя: ")\nprint("Привет, " + name + "!")',
        output: "Привет, Алексей!"
      }
    },
    {
      title: "input() возвращает строку!",
      content: [
        "Важно: input() ВСЕГДА возвращает строку (тип str).",
        "Даже если пользователь введёт число 42, результат будет строка '42'.",
        "Со строкой нельзя делать математические операции!",
        "Попытка сложить строку '5' и число 10 приведёт к ошибке."
      ],
      rule: "input() всегда возвращает str, даже для чисел",
      codeExample: {
        description: "Проверка типа данных",
        code: 'x = input("Число: ")\nprint(type(x))',
        output: "<class 'str'>",
        explanations: [
          { line: "type(x)", explanation: "Показывает тип переменной — строка (str)." }
        ]
      },
      note: "Это самая частая ошибка новичков: забыть преобразовать input() в число!"
    },
    {
      title: "Ввод целых чисел",
      content: [
        "Для работы с целыми числами нужно преобразовать результат input().",
        "Используйте функцию int() для преобразования строки в целое число.",
        "Можно записать в две строки или в одну (вложенный вызов).",
        "Если пользователь введёт не число, программа выдаст ошибку!"
      ],
      rule: "int(input()) — ввод целого числа",
      codeExample: {
        description: "Ввод целого числа",
        code: 'age = int(input("Возраст: "))\nprint("Через 10 лет:", age + 10)',
        output: "Через 10 лет: 24",
        explanations: [
          { line: "int(input(...))", explanation: "Сначала input(), потом int() — преобразование в число." },
          { line: "age + 10", explanation: "Теперь можно делать математику с числом." }
        ]
      },
      exampleTask: {
        description: "Спросите возраст и выведите, сколько лет будет через 10 лет",
        code: 'age = int(input("Возраст: "))\nprint(age + 10)',
        output: "24"
      }
    },
    {
      title: "Ввод дробных чисел",
      content: [
        "Для дробных чисел используйте функцию float().",
        "Пользователь должен использовать точку как разделитель: 3.14, а не 3,14.",
        "float() также работает с целыми числами: float('5') → 5.0.",
        "Принцип тот же: float(input('подсказка'))."
      ],
      rule: "float(input()) — ввод дробного числа",
      codeExample: {
        description: "Ввод дробного числа",
        code: 'price = float(input("Цена: "))\ndiscount = price * 0.8\nprint(discount)',
        output: "800.0",
        explanations: [
          { line: "float(input(...))", explanation: "Преобразуем ввод в дробное число." },
          { line: "price * 0.8", explanation: "80% от цены = скидка 20%." }
        ]
      },
      exampleTask: {
        description: "Введите цену товара и выведите цену со скидкой 20%",
        code: 'price = float(input("Цена: "))\nprint(price * 0.8)',
        output: "800.0"
      }
    },
    {
      title: "Несколько вводов подряд",
      content: [
        "Можно использовать input() несколько раз для разных данных.",
        "Каждый input() ждёт своего ввода от пользователя.",
        "Сохраняйте результаты в разные переменные.",
        "Порядок ввода соответствует порядку input() в коде."
      ],
      rule: "Несколько input() = несколько запросов данных",
      codeExample: {
        description: "Ввод нескольких значений",
        code: 'a = int(input("Первое число: "))\nb = int(input("Второе число: "))\nprint(a + b)',
        output: "40",
        explanations: [
          { line: "a = int(input(...))", explanation: "Первый запрос — первое число." },
          { line: "b = int(input(...))", explanation: "Второй запрос — второе число." },
          { line: "a + b", explanation: "Складываем два введённых числа." }
        ]
      },
      exampleTask: {
        description: "Запросите два числа и выведите их сумму",
        code: 'a = int(input())\nb = int(input())\nprint(a + b)',
        output: "40"
      }
    },
    {
      title: "Ввод в одну строку: split()",
      content: [
        "Иногда удобнее ввести несколько значений в одну строку через пробел.",
        "Метод split() разделяет строку по пробелам на части.",
        "Результат можно сразу распаковать в несколько переменных.",
        "Количество переменных должно совпадать с количеством введённых значений!"
      ],
      rule: "a, b = input().split() — разделить ввод по пробелам",
      codeExample: {
        description: "Ввод через пробел",
        code: 'first, last = input("Имя Фамилия: ").split()\nprint("Фамилия:", last)\nprint("Имя:", first)',
        output: "Фамилия: Петров\nИмя: Иван",
        explanations: [
          { line: ".split()", explanation: "Разделяет строку по пробелам на части." },
          { line: "first, last = ...", explanation: "Распаковка в две переменные." }
        ]
      },
      exampleTask: {
        description: "Введите имя и фамилию через пробел, выведите 'Фамилия: ... Имя: ...'",
        code: 'name, surname = input().split()\nprint("Фамилия:", surname, "Имя:", name)',
        output: "Фамилия: Петров Имя: Иван"
      }
    },
    {
      title: "Ввод чисел через пробел",
      content: [
        "При вводе чисел через пробел нужно преобразовать каждое значение.",
        "split() возвращает строки, поэтому нужен int() или float().",
        "Можно преобразовать в два шага или использовать map().",
        "map(int, список) применяет int() к каждому элементу списка."
      ],
      rule: "a, b = map(int, input().split()) — ввод чисел через пробел",
      codeExample: {
        description: "Ввод двух чисел через пробел",
        code: 'a, b = map(int, input("Два числа: ").split())\nprint(a * b)',
        output: "42",
        explanations: [
          { line: "map(int, ...)", explanation: "Применяет int() к каждому элементу." },
          { line: ".split()", explanation: "Разделяет ввод по пробелам." }
        ]
      },
      exampleTask: {
        description: "Введите два числа через пробел и выведите их произведение",
        code: 'a, b = map(int, input().split())\nprint(a * b)',
        output: "42"
      }
    },
    {
      title: "Обработка ошибок ввода",
      content: [
        "Если пользователь введёт текст вместо числа, int() вызовет ошибку.",
        "Программа аварийно завершится с сообщением ValueError.",
        "На начальном этапе мы предполагаем, что пользователь вводит правильные данные.",
        "Позже вы изучите try-except для обработки ошибок."
      ],
      rule: "int('текст') → ValueError (ошибка)",
      codeExample: {
        description: "Корректный ввод числа",
        code: 'x = int(input("Число: "))\nprint("Вы ввели:", x)',
        output: "Вы ввели: 42",
        explanations: [
          { line: "int(input(...))", explanation: "Работает, если пользователь вводит число." }
        ]
      },
      note: "Пока что просто следите, чтобы тесты использовали корректные входные данные."
    },
    {
      title: "Практические примеры",
      content: [
        "Рассмотрим типичные задачи с вводом данных.",
        "Обычно нужно: получить данные → обработать → вывести результат.",
        "Всегда думайте о типе данных: текст или число?",
        "Используйте понятные подсказки для пользователя."
      ],
      codeExample: {
        description: "Полный пример: калькулятор возраста",
        code: 'name = input("Имя: ")\nyear = int(input("Год рождения: "))\nage = 2024 - year\nprint(name + ", тебе " + str(age) + " лет")',
        output: "Мария, тебе 16 лет",
        explanations: [
          { line: "name = input(...)", explanation: "Получаем имя (строка)." },
          { line: "year = int(input(...))", explanation: "Получаем год (число)." },
          { line: "2024 - year", explanation: "Вычисляем возраст." }
        ]
      },
      exampleTask: {
        description: "Запросите имя и год рождения, выведите возраст в 2024 году",
        code: 'name = input()\nyear = int(input())\nprint(name + ", тебе " + str(2024 - year) + " лет")',
        output: "Мария, тебе 16 лет"
      }
    }
  ],
  math: [
    {
      title: "Математические операции в Python",
      content: [
        "Python — отличный калькулятор! Он умеет выполнять все базовые операции.",
        "Операции записываются привычными символами: +, -, *, /.",
        "Есть и специальные операции: целочисленное деление, остаток, степень.",
        "Приоритет операций такой же, как в математике."
      ],
      rule: "+  -  *  / — основные математические операции",
      codeExample: {
        description: "Базовые операции",
        code: "print(10 + 5)\nprint(10 - 5)\nprint(10 * 5)\nprint(10 / 5)",
        output: "15\n5\n50\n2.0",
        explanations: [
          { line: "+", explanation: "Сложение." },
          { line: "-", explanation: "Вычитание." },
          { line: "*", explanation: "Умножение." },
          { line: "/", explanation: "Деление (всегда дробный результат!)." }
        ]
      }
    },
    {
      title: "Деление в Python",
      content: [
        "Обычное деление (/) ВСЕГДА даёт дробный результат (float).",
        "Даже 10 / 5 = 2.0, а не 2.",
        "Это важно помнить при сравнениях и форматировании вывода.",
        "Для получения целого результата используйте // (целочисленное деление)."
      ],
      rule: "/ — обычное деление (всегда float)",
      codeExample: {
        description: "Особенности деления",
        code: "print(10 / 5)\nprint(17 / 4)\nprint(type(10 / 5))",
        output: "2.0\n4.25\n<class 'float'>",
        explanations: [
          { line: "10 / 5", explanation: "Результат 2.0 — дробное, не целое!" },
          { line: "17 / 4", explanation: "Результат 4.25." },
          { line: "type(...)", explanation: "Даже при делении нацело — тип float." }
        ]
      },
      exampleTask: {
        description: "Разделите 17 на 4 и выведите результат",
        code: "print(17 / 4)",
        output: "4.25"
      }
    },
    {
      title: "Целочисленное деление //",
      content: [
        "Оператор // выполняет деление с отбрасыванием дробной части.",
        "Результат всегда округляется вниз (к меньшему числу).",
        "17 // 5 = 3 (три раза по 5 помещается в 17).",
        "Используется, когда нужен только целый результат."
      ],
      rule: "// — целочисленное деление (отбрасывает дробную часть)",
      codeExample: {
        description: "Целочисленное деление",
        code: "print(17 // 5)\nprint(100 // 7)\nprint(7 // 2)",
        output: "3\n14\n3",
        explanations: [
          { line: "17 // 5", explanation: "17 / 5 = 3.4 → результат: 3." },
          { line: "100 // 7", explanation: "100 / 7 = 14.28... → результат: 14." }
        ]
      },
      exampleTask: {
        description: "Сколько полных недель в 100 днях?",
        code: "print(100 // 7)",
        output: "14"
      }
    },
    {
      title: "Остаток от деления %",
      content: [
        "Оператор % (модуло) возвращает остаток от деления.",
        "17 % 5 = 2 (17 = 5*3 + 2, остаток 2).",
        "Очень полезен для проверки делимости и циклических операций.",
        "Если x % 2 == 0, то x — чётное число."
      ],
      rule: "% — остаток от деления (модуло)",
      codeExample: {
        description: "Остаток от деления",
        code: "print(17 % 5)\nprint(123 % 10)\nprint(8 % 2)",
        output: "2\n3\n0",
        explanations: [
          { line: "17 % 5", explanation: "17 = 5*3 + 2, остаток = 2." },
          { line: "123 % 10", explanation: "Последняя цифра числа = 3." },
          { line: "8 % 2", explanation: "Остаток 0 → число чётное." }
        ]
      },
      exampleTask: {
        description: "Чему равен остаток от деления 123 на 10?",
        code: "print(123 % 10)",
        output: "3"
      }
    },
    {
      title: "Извлечение цифр числа",
      content: [
        "Комбинация // и % позволяет работать с цифрами числа.",
        "n % 10 — последняя цифра числа n.",
        "n // 10 — число без последней цифры.",
        "Это часто используется в задачах на обработку чисел."
      ],
      rule: "% 10 — последняя цифра | // 10 — отбросить п��следнюю",
      codeExample: {
        description: "Работа с цифрами",
        code: "n = 9876\nprint(n % 10)\nprint(n // 10)\nprint(n // 10 % 10)",
        output: "6\n987\n7",
        explanations: [
          { line: "n % 10", explanation: "Последняя цифра: 6." },
          { line: "n // 10", explanation: "Без последней: 987." },
          { line: "n // 10 % 10", explanation: "Предпоследняя цифра: 7." }
        ]
      },
      exampleTask: {
        description: "Дано число 9876. Выведите его последнюю цифру.",
        code: "n = 9876\nprint(n % 10)",
        output: "6"
      }
    },
    {
      title: "Возведение в степень **",
      content: [
        "Оператор ** возводит число в степень.",
        "2 ** 3 = 8 (два в кубе: 2 * 2 * 2).",
        "Можно использовать дробные степени: 9 ** 0.5 = 3.0 (квадратный корень).",
        "Любое число в степени 0 равно 1."
      ],
      rule: "** — возведение в степень",
      codeExample: {
        description: "Степень числа",
        code: "print(2 ** 3)\nprint(7 ** 2)\nprint(9 ** 0.5)",
        output: "8\n49\n3.0",
        explanations: [
          { line: "2 ** 3", explanation: "2 в кубе: 2 * 2 * 2 = 8." },
          { line: "7 ** 2", explanation: "7 в квадрате: 7 * 7 = 49." },
          { line: "9 ** 0.5", explanation: "Квадратный корень из 9 = 3.0." }
        ]
      },
      exampleTask: {
        description: "Вычислите 7 в квадрате",
        code: "print(7 ** 2)",
        output: "49"
      }
    },
    {
      title: "Практический пример",
      content: [
        "Рассмотрим задачу: определение времени суток по часу.",
        "Используем несколько условий elif для проверки диапазонов.",
        "Ночь: 0-5, Утро: 6-11, День: 12-17, Вечер: 18-23.",
        "Это типичная задача на множественные условия."
      ],
      codeExample: {
        description: "Время суток",
        code: 'hour = 14\nif hour < 6:\n    print("Ночь")\nelif hour < 12:\n    print("Утро")\nelif hour < 18:\n    print("День")\nelse:\n    print("Вечер")',
        output: "День",
        explanations: [
          { line: "hour < 6", explanation: "14 < 6? Нет." },
          { line: "hour < 12", explanation: "14 < 12? Нет." },
          { line: "hour < 18", explanation: "14 < 18? Да — выводим 'День'." }
        ]
      },
      exampleTask: {
        description: "Определите время суток для hour = 14",
        code: 'hour = 14\nif hour < 6:\n    print("Ночь")\nelif hour < 12:\n    print("Утро")\nelif hour < 18:\n    print("День")\nelse:\n    print("Вечер")',
        output: "День"
      }
    }
  ],
  logic: [
    {
      title: "Условные операторы",
      content: [
        "Условные операторы позволяют программе принимать решения.",
        "В зависимости от условия выполняется тот или иной блок кода.",
        "Это как развилка: если условие верно — идём одним путём, иначе — другим.",
        "Основные операторы: if, elif, else."
      ],
      rule: "Условные операторы = принятие решений в программе",
      codeExample: {
        description: "Простое решение",
        code: 'age = 18\nif age >= 18:\n    print("Доступ разрешён")',
        output: "Доступ разрешён",
        explanations: [
          { line: "if age >= 18:", explanation: "Проверяем условие." },
          { line: "print(...)", explanation: "Код с отступом выполняется, если условие True." }
        ]
      }
    },
    {
      title: "Оператор if",
      content: [
        "if проверяет условие и выполняет код, если условие истинно.",
        "После условия обязательно ставится двоеточие :.",
        "Код внутри if должен иметь отступ (4 пробела или Tab).",
        "Если условие ложно, код внутри if пропускается."
      ],
      rule: "if условие:\n    действие",
      codeExample: {
        description: "Структура if",
        code: 'n = 7\nif n > 0:\n    print("Положительное")',
        output: "Положительное",
        explanations: [
          { line: "if n > 0:", explanation: "Проверяем: n больше 0? Да, 7 > 0." },
          { line: "print(...)", explanation: "Условие истинно — выводится сообщение." }
        ]
      },
      exampleTask: {
        description: "Если число n больше 0, выведите 'Положительное'",
        code: 'n = int(input())\nif n > 0:\n    print("Положительное")',
        output: "Положительное"
      }
    },
    {
      title: "Оператор if-else",
      content: [
        "else добавляет альтернативу: что делать, если условие ложно.",
        "else не имеет своего условия — он срабатывает 'в остальных случаях'.",
        "После else тоже ставится двоеточие.",
        "Выполняется либо блок if, либо блок else — никогда оба."
      ],
      rule: "if условие:\n    действие_да\nelse:\n    действие_нет",
      codeExample: {
        description: "if-else",
        code: 'n = 7\nif n % 2 == 0:\n    print("Чётное")\nelse:\n    print("Нечётное")',
        output: "Нечётное",
        explanations: [
          { line: "n % 2 == 0", explanation: "Остаток от деления на 2 равен 0?" },
          { line: "else:", explanation: "Если условие ложно — выполняется else." }
        ]
      },
      exampleTask: {
        description: "Если число чётное, выведите 'Чётное', иначе 'Нечётное'",
        code: 'n = int(input())\nif n % 2 == 0:\n    print("Чётное")\nelse:\n    print("Нечётное")',
        output: "Нечётное"
      }
    },
    {
      title: "Оператор elif",
      content: [
        "elif (else if) позволяет проверить несколько условий по очереди.",
        "Проверки идут сверху вниз, выполняется первый истинный блок.",
        "После первого истинного условия остальные не проверяются.",
        "else в конце — необязательный блок 'по умолчанию'."
      ],
      rule: "if условие1:\n    ...\nelif условие2:\n    ...\nelse:\n    ...",
      codeExample: {
        description: "Несколько условий",
        code: 'score = 72\nif score >= 85:\n    print(5)\nelif score >= 70:\n    print(4)\nelif score >= 50:\n    print(3)\nelse:\n    print(2)',
        output: "4",
        explanations: [
          { line: "elif score >= 70:", explanation: "72 >= 70? Да — выводим 4." },
          { line: "else:", explanation: "Если ни одно условие не выполнено." }
        ]
      },
      exampleTask: {
        description: "Определите оценку: >= 85 -> 5, >= 70 -> 4, >= 50 -> 3, иначе 2",
        code: 'score = int(input())\nif score >= 85:\n    print(5)\nelif score >= 70:\n    print(4)\nelif score >= 50:\n    print(3)\nelse:\n    print(2)',
        output: "4"
      }
    },
    {
      title: "Операторы сравнения",
      content: [
        "Для создания условий используются операторы сравнения.",
        "Результат сравнения — логическое значение: True или False.",
        "== проверяет равенство (не путать с = присваиванием!).",
        "!= означает 'не равно'."
      ],
      rule: "== != > < >= <=",
      codeExample: {
        description: "Операторы сравнения",
        code: "x = 10\nprint(x == 10)\nprint(x > 5)\nprint(x <= 9)",
        output: "True\nTrue\nFalse",
        explanations: [
          { line: "x == 10", explanation: "x равен 10? True." },
          { line: "x > 5", explanation: "x больше 5? True." },
          { line: "x <= 9", explanation: "x <= 9? False (10 не <= 9)." }
        ]
      },
      note: "Ошибка: if x = 5 — это присваивание! Нужно: if x == 5"
    },
    {
      title: "Логические операторы",
      content: [
        "Логические операторы объединяют несколько условий.",
        "and — И: оба условия должны быть истинны.",
        "or — ИЛИ: хотя бы одно условие истинно.",
        "not — НЕ: инвертирует условие (True -> False, False -> True)."
      ],
      rule: "and — И | or — ИЛИ | not — НЕ",
      codeExample: {
        description: "Составные условия",
        code: 'n = 15\nif n >= 10 and n <= 20:\n    print("В диапазоне")',
        output: "В диапазоне",
        explanations: [
          { line: "n >= 10 and n <= 20", explanation: "15>=10 И 15<=20? True and True = True." }
        ]
      },
      exampleTask: {
        description: "Проверьте: число от 10 до 20 включительно. Если да — 'В диапазоне'",
        code: 'n = int(input())\nif n >= 10 and n <= 20:\n    print("В диапазоне")',
        output: "В диапазоне"
      }
    },
    {
      title: "Вложенные условия",
      content: [
        "Внутри if можно писать другой if — это вложенное условие.",
        "Каждый уровень вложенности — дополнительный отступ.",
        "Используйте, когда второе условие имеет смысл только при истинном первом.",
        "Глубокая вложенность усложняет код — старайтесь избегать."
      ],
      rule: "if внешнее:\n    if внутрен��ее:\n        действие",
      codeExample: {
        description: "Положительное и чётное",
        code: 'n = 12\nif n > 0:\n    if n % 2 == 0:\n        print("Положительное чётное")',
        output: "Положительное чётное",
        explanations: [
          { line: "if n > 0:", explanation: "Сначала проверяем: положительное?" },
          { line: "if n % 2 == 0:", explanation: "��сл�� да �� проверяем: чётное?" }
        ]
      },
      exampleTask: {
        description: "Если число положительное И чётное, выведите 'Положительное чётное'",
        code: 'n = int(input())\nif n > 0:\n    if n % 2 == 0:\n        print("Положительное чётное")',
        output: "Положительное чётное"
      }
    },
    {
      title: "Сравнение строк",
      content: [
        "Строки тоже можно сравнивать операторами == и !=.",
        "Сравнение регистрозависимое: 'Привет' != 'привет'.",
        "Можно использовать .lower() для игнорирования регистра.",
        "Это полезно для проверки паролей и пользовательского ввода."
      ],
      rule: "== != — сравнение строк (регистрозависимое)",
      codeExample: {
        description: "Сравнение строк",
        code: 'password = "secret"\nuser_input = "Secret"\nif password == user_input:\n    print("Верно")\nelse:\n    print("Неверно")',
        output: "Неверно",
        explanations: [
          { line: '== "Secret"', explanation: "'secret' != 'Secret' — регистр важен!" }
        ]
      },
      exampleTask: {
        description: "Проверьте пароль (регистр важен): если 'secret' — 'Верно', иначе 'Неверно'",
        code: 'password = input()\nif password == "secret":\n    print("Верно")\nelse:\n    print("Неверно")',
        output: "Неверно"
      }
    },
    {
      title: "Практический пример",
      content: [
        "Рассмотрим задачу: проверка года на високосность.",
        "Високосный год: делится на 4, но НЕ на 100, ИЛИ делится на 400.",
        "Используем логические операторы and, or.",
        "Это комплексная задача на условия."
      ],
      codeExample: {
        description: "Проверка високосного года",
        code: 'year = 2024\nif (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:\n    print("Високосный")\nelse:\n    print("Обычный")',
        output: "Високосный",
        explanations: [
          { line: "year % 4 == 0", explanation: "Делится на 4? Да." },
          { line: "year % 100 != 0", explanation: "НЕ делится на 100? Да." },
          { line: "or year % 400 == 0", explanation: "ИЛИ делится на 400." }
        ]
      },
      exampleTask: {
        description: "Проверьте, является ли 2024 високосным годом",
        code: 'year = 2024\nif (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:\n    print("Високосный")\nelse:\n    print("Обычный")',
        output: "Високосный"
      }
    }
  ],
  loops: [
    {
      title: "Что такое циклы?",
      content: [
        "Циклы позволяют выполнять код многократно.",
        "Вместо копирования кода 100 раз — один раз внутри цикла.",
        "В Python два основных цикла: for и while.",
        "for — когда знаем количество повторений, while — пока условие верно."
      ],
      rule: "Цикл = многократное выполнение блока кода",
      codeExample: {
        description: "Зачем нужны циклы",
        code: 'for i in range(5):\n    print("Привет")',
        output: "Привет\nПривет\nПривет\nПривет\nПривет",
        explanations: [
          { line: "range(5)", explanation: "Повторить 5 раз." },
          { line: "print(...)", explanation: "Этот код выполнится 5 раз." }
        ]
      }
    },
    {
      title: "Цикл for с range()",
      content: [
        "for используется для перебора последовательности значений.",
        "range(n) создаёт последовательность чисел от 0 до n-1.",
        "Переменная цикла (обычно i) принимает каждое значение по очереди.",
        "Код внутри for должен иметь отступ."
      ],
      rule: "for i in range(n):\n    действие",
      codeExample: {
        description: "Базовый цикл for",
        code: "for i in range(5):\n    print(i)",
        output: "0\n1\n2\n3\n4",
        explanations: [
          { line: "range(5)", explanation: "i будет 0, 1, 2, 3, 4." },
          { line: "print(i)", explanation: "Выводим текущее значение i." }
        ]
      },
      exampleTask: {
        description: "Выведите числа от 0 до 4, каждое на новой строке",
        code: "for i in range(5):\n    print(i)",
        output: "0\n1\n2\n3\n4"
      }
    },
    {
      title: "Параметры range()",
      content: [
        "range() может принимать до трёх параметров.",
        "range(end) — от 0 до end-1.",
        "range(start, end) — от start до end-1.",
        "range(start, end, step) — с заданным шагом."
      ],
      rule: "range(start, end, step)",
      codeExample: {
        description: "Чётные числа от 2 до 10",
        code: "for i in range(2, 11, 2):\n    print(i)",
        output: "2\n4\n6\n8\n10",
        explanations: [
          { line: "range(2, 11, 2)", explanation: "От 2 до 10, шаг 2." },
          { line: "print(i)", explanation: "Выводит каждое чётное число." }
        ]
      },
      exampleTask: {
        description: "Выведите чётные числа от 2 до 10",
        code: "for i in range(2, 11, 2):\n    print(i)",
        output: "2\n4\n6\n8\n10"
      }
    },
    {
      title: "Цикл while",
      content: [
        "while выполняется, пока условие истинно.",
        "Перед каждым повторением проверяется условие.",
        "Если условие сразу ложно, тело цикла не выполнится ни разу.",
        "Важно изменять переменную в цикле, иначе будет бесконечный цикл!"
      ],
      rule: "while условие:\n    действие",
      codeExample: {
        description: "Базовый цикл while",
        code: "i = 1\nwhile i <= 5:\n    print(i)\n    i += 1",
        output: "1\n2\n3\n4\n5",
        explanations: [
          { line: "while i <= 5:", explanation: "Пока i <= 5, выполняем цикл." },
          { line: "i += 1", explanation: "ВАЖНО: увеличиваем счётчик!" }
        ]
      },
      exampleTask: {
        description: "Используя while, выведите числа от 1 до 5",
        code: "i = 1\nwhile i <= 5:\n    print(i)\n    i += 1",
        output: "1\n2\n3\n4\n5"
      }
    },
    {
      title: "Накопление суммы",
      content: [
        "Частая задача: посчитать сумму чисел в цикле.",
        "Создаём переменную-накопитель перед циклом (обычно = 0).",
        "В цикле прибавляем к ней значения.",
        "После цикла переменная содержит итоговую сумму."
      ],
      rule: "total = 0 -> в цикле: total += значение",
      codeExample: {
        description: "Сумма чисел от 1 до 10",
        code: "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)",
        output: "55",
        explanations: [
          { line: "total = 0", explanation: "Начальная сумма = 0." },
          { line: "total += i", explanation: "Прибавляем текущее i к сумме." }
        ]
      },
      exampleTask: {
        description: "Вычислите сумму чисел от 1 до 10",
        code: "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)",
        output: "55"
      }
    },
    {
      title: "Оператор break",
      content: [
        "break немедленно прерывает цикл.",
        "Выполнение продолжается после цикла.",
        "Используется для досрочного выхода при выполнении условия.",
        "Работает в for и while."
      ],
      rule: "break — выход из цикла",
      codeExample: {
        description: "Выход при достижении суммы",
        code: "total = 0\ni = 1\nwhile True:\n    if total + i > 10:\n        break\n    print(i)\n    total += i\n    i += 1",
        output: "1\n2\n3\n4",
        explanations: [
          { line: "if total + i > 10:", explanation: "Проверяем, не превысит ли сумма 10." },
          { line: "break", explanation: "Если да — выходим из цикла." }
        ]
      },
      exampleTask: {
        description: "Выводите числа 1, 2, 3... пока сумма не превысит 10",
        code: "total = 0\ni = 1\nwhile True:\n    if total + i > 10:\n        break\n    print(i)\n    total += i\n    i += 1",
        output: "1\n2\n3\n4"
      }
    },
    {
      title: "Оператор continue",
      content: [
        "continue пропускает текущую итерацию и переходит к следующей.",
        "Код после continue в текущей итерации не выполняется.",
        "Цикл не прерывается, а продолжает работу.",
        "Удобно для пропуска определённых значений."
      ],
      rule: "continue — пропустить итерацию",
      codeExample: {
        description: "Пропуск кратных 3",
        code: "for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i)",
        output: "1\n2\n4\n5\n7\n8\n10",
        explanations: [
          { line: "if i % 3 == 0:", explanation: "Если число кратно 3..." },
          { line: "continue", explanation: "...пропускаем его." }
        ]
      },
      exampleTask: {
        description: "Выведите числа от 1 до 10, пропуская кратные 3",
        code: "for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i)",
        output: "1\n2\n4\n5\n7\n8\n10"
      }
    },
    {
      title: "Вложенные циклы",
      content: [
        "Цикл можно разместить внутри другого цикла.",
        "Внутренний цикл полностью выполняется на каждой итерации внешнего.",
        "Используется для работы с таблицами, матрицами, сочетаниями.",
        "Каждый уровень вложенности — дополнительный отступ."
      ],
      rule: "for i:\n    for j:\n        действие",
      codeExample: {
        description: "Все пары чисел",
        code: "for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, j)",
        output: "1 1\n1 2\n2 1\n2 2",
        explanations: [
          { line: "for i in range(1, 3):", explanation: "Внешний цикл: i = 1, 2." },
          { line: "for j in range(1, 3):", explanation: "Для каждого i: j = 1, 2." }
        ]
      },
      exampleTask: {
        description: "Выведите все пары (i, j) где i и j от 1 до 2",
        code: "for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, j)",
        output: "1 1\n1 2\n2 1\n2 2"
      }
    },
    {
      title: "Цикл по строке",
      content: [
        "for может перебирать символы строки.",
        "Каждый символ становится значением переменной цикла.",
        "Удобно для посимвольной обработки текста.",
        "Также можно использовать range(len(строка)) для доступа по индексу."
      ],
      rule: "for char in string: — перебор символов",
      codeExample: {
        description: "Подсчёт букв",
        code: 'word = "программирование"\ncount = 0\nfor char in word:\n    if char == "о":\n        count += 1\nprint(count)',
        output: "3",
        explanations: [
          { line: "for char in word:", explanation: "Перебираем каждый символ строки." },
          { line: 'if char == "о":', explanation: "Проверяем, это буква 'о'?" }
        ]
      },
      exampleTask: {
        description: "Посчитайте количество букв 'о' в слове 'программирование'",
        code: 'word = "программирование"\ncount = 0\nfor char in word:\n    if char == "о":\n        count += 1\nprint(count)',
        output: "3"
      }
    },
    {
      title: "Практический пример",
      content: [
        "Задача: найти все делители числа.",
        "Делитель — число, на которое делится без остатка.",
        "Перебираем числа от 1 до n, проверяем условие n % i == 0.",
        "Выводим все подходящие числа."
      ],
      codeExample: {
        description: "Делители числа",
        code: 'n = 12\nresult = []\nfor i in range(1, n + 1):\n    if n % i == 0:\n        result.append(str(i))\nprint(" ".join(result))',
        output: "1 2 3 4 6 12",
        explanations: [
          { line: "range(1, n + 1)", explanation: "От 1 до n включительно." },
          { line: "if n % i == 0:", explanation: "Если делится без остатка." }
        ]
      },
      exampleTask: {
        description: "Выведите все делители числа 12",
        code: 'n = 12\nresult = []\nfor i in range(1, n + 1):\n    if n % i == 0:\n        result.append(str(i))\nprint(" ".join(result))',
        output: "1 2 3 4 6 12"
      }
    }
  ]
}

export function TheoryTab({ moduleId }: TheoryTabProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = moduleSlides[moduleId] || moduleSlides.output
  const slide = slides[currentSlide]

  const goToNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const goToPrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Slide content - scrollable */}
      <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Slide title with gradient */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
              {slide.title}
            </h1>
          </div>

          {/* Main content points */}
          <div className="space-y-4 pl-2">
            {slide.content.map((point, idx) => (
              <p key={idx} className="text-xl leading-relaxed text-slate-700">
                {point}
              </p>
            ))}
          </div>

          {/* Rule block - amber/yellow with left border */}
          {slide.rule && (
            <Card className="p-6 bg-amber-50 border-l-4 border-l-amber-400 border-amber-200 shadow-md">
              <div className="flex items-center gap-3">
                <Lightbulb className="h-6 w-6 text-amber-500" />
                <span className="text-amber-700 font-bold text-lg uppercase tracking-wide">Правило</span>
              </div>
              <pre className="mt-3 text-xl font-mono text-slate-800 whitespace-pre-wrap">
                {slide.rule}
              </pre>
            </Card>
          )}

          {/* Code example with two-pane Mac window */}
          {slide.codeExample && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Code2 className="h-5 w-5 text-violet-500" />
                <h3 className="text-xl font-semibold text-slate-800">
                  {slide.codeExample.description}
                </h3>
              </div>
              
              {/* Mac-style two-pane window: Code + Output */}
              <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl shadow-slate-300/50">
                {/* Mac window header */}
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-800">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-sm font-medium text-slate-400 ml-2">
                    main.py
                  </span>
                </div>
                
                {/* Top pane: Code */}
                <div className="bg-slate-900 p-5 font-mono text-lg leading-relaxed">
                  {/* Handle both new format (code string) and old format (lines array) */}
                  {slide.codeExample?.code ? (
                    slide.codeExample.code.split('\n').map((line, idx) => (
                      <div key={idx} className="flex">
                        <span className="w-8 text-slate-600 text-right mr-4 select-none">{idx + 1}</span>
                        <SyntaxHighlightedCode code={line || "\u00A0"} />
                      </div>
                    ))
                  ) : (
                    // Fallback for old format with lines array
                    (slide.codeExample as any).lines?.map((line: any, idx: number) => (
                      <div key={idx} className="flex">
                        <span className="w-8 text-slate-600 text-right mr-4 select-none">{idx + 1}</span>
                        <SyntaxHighlightedCode code={line.code || "\u00A0"} />
                      </div>
                    ))
                  )}
                </div>
                
                {/* Bottom pane: Console/Output */}
                <div className="bg-black border-t border-slate-700">
                  <div className="px-4 py-2 border-b border-slate-800">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Консоль
                    </span>
                  </div>
                  <pre className="p-4 font-mono text-lg text-green-400 min-h-[50px]">
                    <span className="text-slate-500 mr-2">&gt;</span>
                    {slide.codeExample.output || (slide.codeExample as any).lines?.map((l: any) => l.explanation).join('\n')}
                  </pre>
                </div>
              </div>
              
              {/* Explanations outside the code window */}
              {slide.codeExample.explanations && slide.codeExample.explanations.length > 0 && (
                <div className="mt-4 space-y-2">
                  <h4 className="text-base font-semibold text-slate-700 uppercase tracking-wide">
                    Разбор кода:
                  </h4>
                  <ul className="space-y-2">
                    {slide.codeExample.explanations.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-lg text-slate-700">
                        <span className="font-mono text-violet-600 bg-violet-50 px-2 py-0.5 rounded text-base shrink-0">
                          {item.line}
                        </span>
                        <span>{item.explanation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Example task with two-pane Mac window */}
          {slide.exampleTask && (
            <div className="space-y-4">
              {/* Task description */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    Пример задачи
                  </h3>
                  <p className="text-lg text-slate-600">
                    {slide.exampleTask.description}
                  </p>
                </div>
              </div>
              
              {/* Mac-style two-pane window: Code + Output */}
              <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl shadow-slate-300/50">
                {/* Mac window header */}
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-800">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-sm font-medium text-slate-400 ml-2">
                    solution.py
                  </span>
                </div>
                
                {/* Top pane: Code */}
                <div className="bg-slate-900 p-5 font-mono text-lg leading-relaxed">
                  {/* Handle new format (code) or show placeholder for old format */}
                  {slide.exampleTask?.code ? (
                    slide.exampleTask.code.split('\n').map((line, idx) => (
                      <div key={idx} className="flex">
                        <span className="w-8 text-slate-600 text-right mr-4 select-none">{idx + 1}</span>
                        <SyntaxHighlightedCode code={line || "\u00A0"} />
                      </div>
                    ))
                  ) : (
                    // Old format fallback - show a placeholder code hint
                    <div className="flex">
                      <span className="w-8 text-slate-600 text-right mr-4 select-none">1</span>
                      <span className="text-slate-400 italic">{"# Напишите решение здесь"}</span>
                    </div>
                  )}
                </div>
                
                {/* Bottom pane: Console/Output */}
                <div className="bg-black border-t border-slate-700">
                  <div className="px-4 py-2 border-b border-slate-800">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Вывод
                    </span>
                  </div>
                  <pre className="p-4 font-mono text-lg text-green-400 min-h-[50px]">
                    <span className="text-slate-500 mr-2">&gt;</span>{slide.exampleTask.output}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* Note - amber style with icon */}
          {slide.note && (
            <Card className="p-6 bg-amber-50 border-l-4 border-l-amber-400 border-amber-200 shadow-sm">
              <div className="flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <span className="text-amber-700 font-bold text-base uppercase tracking-wide">Заметка</span>
              </div>
              <p className="mt-3 text-lg text-slate-700">
                {slide.note}
              </p>
            </Card>
          )}

          {/* Slide pagination - at bottom of content */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <Button 
                variant="outline" 
                size="lg"
                onClick={goToPrev}
                disabled={currentSlide === 0}
                className="gap-2 rounded-xl border-slate-300 hover:bg-slate-100"
              >
                <ChevronLeft className="h-5 w-5" />
                Назад
              </Button>
              
              <div className="flex items-center gap-5">
                <span className="text-lg font-semibold text-slate-700">
                  Слайд {currentSlide + 1} из {slides.length}
                </span>
                <div className="flex gap-2">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        idx === currentSlide 
                          ? "bg-gradient-to-r from-blue-500 to-violet-500 shadow-lg shadow-blue-500/40 scale-110" 
                          : "bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <Button 
                variant="outline" 
                size="lg"
                onClick={goToNext}
                disabled={currentSlide === slides.length - 1}
                className="gap-2 rounded-xl border-slate-300 hover:bg-slate-100"
              >
                Далее
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
            
            <p className="text-center text-slate-500 mt-4">
              Используйте клавиши <kbd className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 text-sm font-mono shadow-sm">←</kbd> <kbd className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 text-sm font-mono shadow-sm">→</kbd> для навигации
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
