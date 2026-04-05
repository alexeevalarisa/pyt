"use client"

import { useState } from "react"
import { CodeEditor } from "@/components/code-editor"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  description: string
  hint?: string
  initialCode: string
  expectedOutput: string
}

interface TaskLevel {
  id: string
  title: string
  color: string
  badgeColor: string
  tasks: Task[]
}

interface ModuleTasks {
  [key: string]: TaskLevel[]
}

const moduleTasks: ModuleTasks = {
  output: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-success",
      badgeColor: "bg-success/10 text-success border-success/20",
      tasks: [
        { id: "o1", title: "Задача 1", description: "Выведите на экран: Привет, мир!", initialCode: 'print("")', expectedOutput: "Привет, мир!" },
        { id: "o2", title: "Задача 2", description: "Выведите число 2025", initialCode: "print()", expectedOutput: "2025" },
        { id: "o3", title: "Задача 3", description: "Выведите: Я учу Python", initialCode: 'print("")', expectedOutput: "Я учу Python" },
        { id: "o4", title: "Задача 4", description: "Выведите число 100", initialCode: "print()", expectedOutput: "100" },
        { id: "o5", title: "Задача 5", description: "Выведите: Добро пожаловать!", initialCode: 'print("")', expectedOutput: "Добро пожаловать!" },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-primary",
      badgeColor: "bg-primary/10 text-primary border-primary/20",
      tasks: [
        { id: "o6", title: "Задача 6", description: "Выведите два числа 10 и 20 на одной строке через пробел", initialCode: "print()", expectedOutput: "10 20" },
        { id: "o7", title: "Задача 7", description: "Выведите: Мне 14 лет (используя числа и текст)", initialCode: "print()", expectedOutput: "Мне 14 лет" },
        { id: "o8", title: "Задача 8", description: "Выведите результат сложения 25 + 17", initialCode: "print()", expectedOutput: "42" },
        { id: "o9", title: "Задача 9", description: "Выведите: Python - это круто!", initialCode: 'print("")', expectedOutput: "Python - это круто!" },
        { id: "o10", title: "Задача 10", description: "Выведите три числа: 1 2 3 на одной строке", initialCode: "print()", expectedOutput: "1 2 3" },
      ],
    },
    {
      id: "level3",
      title: "Уровень 3: Продвинутые",
      color: "text-[oklch(0.65_0.2_40)]",
      badgeColor: "bg-[oklch(0.65_0.2_40)]/10 text-[oklch(0.65_0.2_40)] border-[oklch(0.65_0.2_40)]/20",
      tasks: [
        { id: "o11", title: "Задача 11", description: "Выведите две строки: первая строка содержит текст 'Строка 1', вторая строка содержит текст 'Строка 2'. Используйте специальный символ переноса строки \\n внутри одного вызова print().", initialCode: 'print("")', expectedOutput: "Строка 1\nСтрока 2" },
        { id: "o12", title: "Задача 12", description: "Выведите текст в формате таблицы: 'Имя:' и 'Алексей' должны быть разделены табуляцией (\\t). Табуляция создаёт большой отступ, как в таблицах.", initialCode: 'print("")', expectedOutput: "Имя:\tАлексей" },
        { id: "o13", title: "Задача 13", description: "Выведите математическое выражение с результатом: '100 * 5 = 500'. Число 500 должно быть получено вычислением 100 * 5, а не написано вручную.", initialCode: "print()", expectedOutput: "100 * 5 = 500" },
        { id: "o14", title: "Задача 14", description: "Выведите числа 1, 2 и 3, каждое на отдельной строке. Используйте один вызов print() со специальным символом \\n для переноса строки.", initialCode: 'print("")', expectedOutput: "1\n2\n3" },
        { id: "o15", title: "Задача 15", description: "Выведите уравнение '2 + 2 = 4', где результат 4 вычисляется Python автоматически с помощью операции сложения 2 + 2.", initialCode: "print()", expectedOutput: "2 + 2 = 4" },
      ],
    },
  ],
  variables: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-success",
      badgeColor: "bg-success/10 text-success border-success/20",
      tasks: [
        { id: "v1", title: "Задача 1", description: "Создайте переменную x со значением 10 и выведите её", initialCode: "x = \nprint()", expectedOutput: "10" },
        { id: "v2", title: "Задача 2", description: "Создайте переменную name со значением 'Алексей' и выведите её", initialCode: 'name = ""\nprint()', expectedOutput: "Алексей" },
        { id: "v3", title: "Задача 3", description: "Создайте переменную age со значением 14 и выведите её", initialCode: "age = \nprint()", expectedOutput: "14" },
        { id: "v4", title: "Задача 4", description: "Создайте переменную city со значением 'Москва' и выведите её", initialCode: 'city = ""\nprint()', expectedOutput: "Москва" },
        { id: "v5", title: "Задача 5", description: "Создайте переменную price со значением 999 и выведите её", initialCode: "price = \nprint()", expectedOutput: "999" },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-primary",
      badgeColor: "bg-primary/10 text-primary border-primary/20",
      tasks: [
        { id: "v6", title: "Задача 6", description: "Создайте две переменные a=5 и b=3, выведите их сумму", initialCode: "a = 5\nb = 3\nprint()", expectedOutput: "8" },
        { id: "v7", title: "Задача 7", description: "Создайте переменную greeting='Привет', добавьте к ней ', мир!' и выведите результат", initialCode: 'greeting = "Привет"\ngreeting = greeting + ", мир!"\nprint()', expectedOutput: "Привет, мир!" },
        { id: "v8", title: "Задача 8", description: "Создайте переменную score=0, увеличьте её на 100 и выведите", initialCode: "score = 0\nscore = score + 100\nprint()", expectedOutput: "100" },
        { id: "v9", title: "Задача 9", description: "Создайте переменные first_name='Иван' и last_name='Петров', выведите их через пробел", initialCode: 'first_name = "Иван"\nlast_name = "Петров"\nprint()', expectedOutput: "Иван Петров" },
        { id: "v10", title: "Задача 10", description: "Создайте переменную n=7, выведите: 'Число: 7'", initialCode: 'n = 7\nprint("Число:", )', expectedOutput: "Число: 7" },
      ],
    },
    {
      id: "level3",
      title: "Уровень 3: Продвинутые",
      color: "text-[oklch(0.65_0.2_40)]",
      badgeColor: "bg-[oklch(0.65_0.2_40)]/10 text-[oklch(0.65_0.2_40)] border-[oklch(0.65_0.2_40)]/20",
      tasks: [
        { id: "v11", title: "Задача 11", description: "Создайте переменные width=10 и height=5 для хранения размеров прямоугольника. Вычислите площадь (width * height), сохраните в переменную area и выведите результат.", initialCode: "width = 10\nheight = 5\narea = \nprint()", expectedOutput: "50" },
        { id: "v12", title: "Задача 12", description: "Создайте переменную temp со значением 25.5 (дробное число). Используйте функцию type() чтобы узнать и вывести тип этой переменной.", initialCode: "temp = 25.5\nprint(type())", expectedOutput: "<class 'float'>" },
        { id: "v13", title: "Задача 13", description: "Даны переменные a=1 и b=2. Поменяйте их значения местами (a должна стать 2, b должна стать 1) и выведите результат: '2 1'. Подсказка: используйте третью временную переменную.", initialCode: "a = 1\nb = 2\n# поменяйте местами\nprint(a, b)", expectedOutput: "2 1" },
        { id: "v14", title: "Задача 14", description: "Создайте переменную count=10 (счётчик). Уменьшите её значение на 3, используя сокращённый оператор -=. Выведите итоговое значение.", initialCode: "count = 10\ncount -= 3\nprint()", expectedOutput: "7" },
        { id: "v15", title: "Задача 15", description: "Создайте переменные a=12 и b=5. Найдите и выведите остаток от деления a на b, используя оператор % (модуль). Это покажет, сколько осталось после деления 12 на 5.", initialCode: "a = 12\nb = 5\nprint()", expectedOutput: "2" },
      ],
    },
  ],
  input: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-success",
      badgeColor: "bg-success/10 text-success border-success/20",
      tasks: [
        { id: "i1", title: "Задача 1", description: "Запросите имя и выведите: Привет, [имя]! (ввод: Алексей)", initialCode: 'name = input("Введите имя: ")\nprint("Привет,", name)', expectedOutput: "Привет, Алексей" },
        { id: "i2", title: "Задача 2", description: "Запросите город и выведите: Вы из города [город] (ввод: Москва)", initialCode: 'city = input("Ваш город: ")\nprint()', expectedOutput: "Вы из города Москва" },
        { id: "i3", title: "Задача 3", description: "Запросите любимый цвет и выведите: Ваш любимый цвет - [цвет] (ввод: синий)", initialCode: 'color = input("Любимый цвет: ")\nprint()', expectedOutput: "Ваш любимый цвет - синий" },
        { id: "i4", title: "Задача 4", description: "Запросите число и выведите его (ввод: 42)", initialCode: 'x = input("Число: ")\nprint()', expectedOutput: "42" },
        { id: "i5", title: "Задача 5", description: "Запросите слово и выведите его дважды через пробел (ввод: Python)", initialCode: 'word = input("Слово: ")\nprint(word, word)', expectedOutput: "Python Python" },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-primary",
      badgeColor: "bg-primary/10 text-primary border-primary/20",
      tasks: [
        { id: "i6", title: "Задача 6", description: "Запросите число и выведите его удвоенное значение (ввод: 15)", initialCode: 'x = int(input("Число: "))\nprint()', expectedOutput: "30" },
        { id: "i7", title: "Задача 7", description: "Запросите возраст и выведите: Через год вам будет [возраст+1] (ввод: 14)", initialCode: 'age = int(input("Возраст: "))\nprint()', expectedOutput: "Через год вам будет 15" },
        { id: "i8", title: "Задача 8", description: "Запросите два числа и выведите их сумму (ввод: 10 и 5)", initialCode: 'a = int(input("Первое число: "))\nb = int(input("Второе число: "))\nprint()', expectedOutput: "15" },
        { id: "i9", title: "Задача 9", description: "Запросите радиус круга и выведите диаметр (ввод: 7)", initialCode: 'r = int(input("Радиус: "))\ndiameter = \nprint()', expectedOutput: "14" },
        { id: "i10", title: "Задача 10", description: "Запросите цену и количество, выведите общую стоимость (ввод: 100 и 3)", initialCode: 'price = int(input("Цена: "))\ncount = int(input("Количество: "))\ntotal = \nprint()', expectedOutput: "300" },
      ],
    },
    {
      id: "level3",
      title: "Уровень 3: Продвинутые",
      color: "text-[oklch(0.65_0.2_40)]",
      badgeColor: "bg-[oklch(0.65_0.2_40)]/10 text-[oklch(0.65_0.2_40)] border-[oklch(0.65_0.2_40)]/20",
      tasks: [
        { id: "i11", title: "Задача 11", description: "Запросите у пользователя имя и возраст (два отдельных ввода). Выведите в формате: '[имя], [возраст] лет'. Тестовый ввод: Катя и 13.", initialCode: 'name = input("Имя: ")\nage = input("Возраст: ")\nprint()', expectedOutput: "Катя, 13 лет" },
        { id: "i12", title: "Задача 12", description: "Запросите три целых числа (каждое на отдельной строке). Вычислите и выведите их среднее арифметическое. Тестовый ввод: 10, 20, 30.", initialCode: 'a = int(input())\nb = int(input())\nc = int(input())\navg = \nprint()', expectedOutput: "20" },
        { id: "i13", title: "Задача 13", description: "Запросите количество секунд (целое число). Переведите в полные минуты, используя целочисленное деление //. Тестовый ввод: 185.", initialCode: 'seconds = int(input("Секунды: "))\nminutes = \nprint()', expectedOutput: "3" },
        { id: "i14", title: "Задача 14", description: "Запросите длину стороны квадрата. Вычислите и выведите площадь квадрата (сторона ** 2). Тестовый ввод: 6.", initialCode: 'side = int(input("Сторона: "))\narea = \nprint()', expectedOutput: "36" },
        { id: "i15", title: "Задача 15", description: "Запросите целое число. Выведите его последнюю цифру, используя остаток от деления на 10. Тестовый ввод: 12345.", initialCode: 'num = int(input("Число: "))\nlast = \nprint()', expectedOutput: "5" },
      ],
    },
  ],
  math: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-success",
      badgeColor: "bg-success/10 text-success border-success/20",
      tasks: [
        { id: "m1", title: "Задача 1", description: "Выведите результат: 15 + 27", initialCode: "print()", expectedOutput: "42" },
        { id: "m2", title: "Задача 2", description: "Выведите результат: 100 - 37", initialCode: "print()", expectedOutput: "63" },
        { id: "m3", title: "Задача 3", description: "Выведите результат: 12 * 8", initialCode: "print()", expectedOutput: "96" },
        { id: "m4", title: "Задача 4", description: "Выведите результат: 81 / 9", initialCode: "print()", expectedOutput: "9.0" },
        { id: "m5", title: "Задача 5", description: "Выведите результат: 2 ** 10", initialCode: "print()", expectedOutput: "1024" },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-primary",
      badgeColor: "bg-primary/10 text-primary border-primary/20",
      tasks: [
        { id: "m6", title: "Задача 6", description: "Выведите результат целочисленного деления: 17 // 5", initialCode: "print()", expectedOutput: "3" },
        { id: "m7", title: "Задача 7", description: "Выведите остаток от деления: 17 % 5", initialCode: "print()", expectedOutput: "2" },
        { id: "m8", title: "Задача 8", description: "Вывед��те результат: (10 + 5) * 2", initialCode: "print()", expectedOutput: "30" },
        { id: "m9", title: "Задача 9", description: "Выведите результат: 100 - 20 * 3", initialCode: "print()", expectedOutput: "40" },
        { id: "m10", title: "Задача 10", description: "Выведите квадрат числа 15", initialCode: "print()", expectedOutput: "225" },
      ],
    },
    {
      id: "level3",
      title: "Уровень 3: Продвинутые",
      color: "text-[oklch(0.65_0.2_40)]",
      badgeColor: "bg-[oklch(0.65_0.2_40)]/10 text-[oklch(0.65_0.2_40)] border-[oklch(0.65_0.2_40)]/20",
      tasks: [
        { id: "m11", title: "Задача 11", description: "Проверьте чётность числа 24. Число чётное, если остаток от деления на 2 равен 0. Выведите этот остаток.", initialCode: "print(24 % 2)", expectedOutput: "0" },
        { id: "m12", title: "Задача 12", description: "Найдите модуль (абсолютное значение) числа -15. Используйте встроенную функцию abs().", initialCode: "print()", expectedOutput: "15" },
        { id: "m13", title: "Задача 13", description: "Округлите дробное число 3.7 до ближайшего целого. Используйте встроенную функцию round().", initialCode: "print()", expectedOutput: "4" },
        { id: "m14", title: "Задача 14", description: "Найдите максимальное значение из трёх чисел: 5, 12, 8. Используйте встроенную функцию max().", initialCode: "print()", expectedOutput: "12" },
        { id: "m15", title: "Задача 15", description: "Вычислите 3 в степени 4 и выведите в формате '3^4 = [результат]'. Используйте оператор ** для возведения в степень.", initialCode: 'print("3^4 =", )', expectedOutput: "3^4 = 81" },
      ],
    },
  ],
  logic: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-success",
      badgeColor: "bg-success/10 text-success border-success/20",
      tasks: [
        { id: "l1", title: "Задача 1", description: "Введите число x. Если x > 5, выведите: Больше пяти. Тест: 10", initialCode: 'x = int(input())\nif x > 5:\n    print("")', expectedOutput: "Больше пяти" },
        { id: "l2", title: "Задача 2", description: "Введите число x. Если x < 5, выведите: Меньше пяти. Тест: 3", initialCode: 'x = int(input())\nif x < 5:\n    print("")', expectedOutput: "Меньше пяти" },
        { id: "l3", title: "Задача 3", description: "Введите число x. Если x == 10, выведите: Равно десяти. Тест: 10", initialCode: 'x = int(input())\nif x == 10:\n    print("")', expectedOutput: "Равно десяти" },
        { id: "l4", title: "Задача 4", description: "Введите число x. Если x != 5, выведите: Не равно пяти. Тест: 7", initialCode: 'x = int(input())\nif x != 5:\n    print("")', expectedOutput: "Не равно пяти" },
        { id: "l5", title: "Задача 5", description: "Введите число x. Если x >= 10, выведите: Не меньше 10. Тест: 15", initialCode: 'x = int(input())\nif x >= 10:\n    print("")', expectedOutput: "Не меньше 10" },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-primary",
      badgeColor: "bg-primary/10 text-primary border-primary/20",
      tasks: [
        { id: "l6", title: "Задача 6", description: "Введите возраст. Если >= 18, выведите 'Взрослый', иначе 'Ребёнок'. Тест: 20", initialCode: 'age = int(input())\nif age >= 18:\n    print("Взрослый")\nelse:\n    print("Ребёнок")', expectedOutput: "Взрослый" },
        { id: "l7", title: "Задача 7", description: "Введите число. Если чётное, выведите 'Чётное', иначе 'Нечётное'. Тест: 7", initialCode: 'num = int(input())\nif num % 2 == 0:\n    print("Чётное")\nelse:\n    print("Нечётное")', expectedOutput: "Нечётное" },
        { id: "l8", title: "Задача 8", description: "Введите число. Если > 0: 'Положительное', < 0: 'Отрицательное', иначе: 'Ноль'. Тест: 0", initialCode: 'x = int(input())\nif x > 0:\n    print("Положительное")\nelif x < 0:\n    print("Отрицательное")\nelse:\n    print("Ноль")', expectedOutput: "Ноль" },
        { id: "l9", title: "Задача 9", description: "Введите баллы. Если >= 90: 'Отлично', >= 70: 'Хорошо', иначе: 'Удовлетворительно'. Тест: 75", initialCode: 'score = int(input())\nif score >= 90:\n    print("Отлично")\nelif score >= 70:\n    print("Хорошо")\nelse:\n    print("Удовлетворительно")', expectedOutput: "Хорошо" },
        { id: "l10", title: "Задача 10", description: "Введите два числа a и b. Выведите большее из них. Тест: 10 и 5", initialCode: 'a = int(input())\nb = int(input())\nif a > b:\n    print(a)\nelse:\n    print(b)', expectedOutput: "10" },
      ],
    },
    {
      id: "level3",
      title: "Уровень 3: Продвинутые",
      color: "text-[oklch(0.65_0.2_40)]",
      badgeColor: "bg-[oklch(0.65_0.2_40)]/10 text-[oklch(0.65_0.2_40)] border-[oklch(0.65_0.2_40)]/20",
      tasks: [
        { id: "l11", title: "Задача 11", description: "Введите число x. Проверьте, находится ли оно в диапазоне от 10 до 20 (не включая границы). Используйте and. Если да — 'В диапазоне'. Тест: 15", initialCode: 'x = int(input())\nif x > 10 and x < 20:\n    print("В диапазоне")', expectedOutput: "В диапазоне" },
        { id: "l12", title: "Задача 12", description: "Введите номер дня недели (0=воскресенье, 6=суббота). Если это выходной (0 или 6), выведите 'Выходной'. Используйте or. Тест: 0", initialCode: 'day = int(input())\nif day == 0 or day == 6:\n    print("Выходной")', expectedOutput: "Выходной" },
        { id: "l13", title: "Задача 13", description: "Введите 0 или 1 (0=не авторизован, 1=авторизован). Если не авторизован, выведите 'Войдите в систему'. Используйте not. Тест: 0", initialCode: 'logged_in = int(input())\nif not logged_in:\n    print("Войдите в систему")', expectedOutput: "Войдите в систему" },
        { id: "l14", title: "Задача 14", description: "Введите год. Проверьте, делится ли он на 4 (упрощённое условие високосности). Если делится — 'Високосный'. Тест: 2024", initialCode: 'year = int(input())\nif year % 4 == 0:\n    print("Високосный")', expectedOutput: "Високосный" },
        { id: "l15", title: "Задача 15", description: "Введите число. Проверьте, делится ли оно одновременно на 3 И на 5. Используйте and. Если да — 'Делится на 3 и 5'. Тест: 15", initialCode: 'num = int(input())\nif num % 3 == 0 and num % 5 == 0:\n    print("Делится на 3 и 5")', expectedOutput: "Делится на 3 и 5" },
      ],
    },
  ],
  loops: [
    {
      id: "level1",
      title: "Уровень 1: Разминка",
      color: "text-success",
      badgeColor: "bg-success/10 text-success border-success/20",
      tasks: [
        { id: "lo1", title: "Задача 1", description: "Выведите числа от 0 до 4", initialCode: "for i in range(5):\n    print(i)", expectedOutput: "0\n1\n2\n3\n4" },
        { id: "lo2", title: "Задача 2", description: "Выведите числа от 1 до 5", initialCode: "for i in range(1, 6):\n    print(i)", expectedOutput: "1\n2\n3\n4\n5" },
        { id: "lo3", title: "Задача 3", description: "Выведите слово 'Привет' 3 раза", initialCode: 'for i in range(3):\n    print("Привет")', expectedOutput: "Привет\nПривет\nПривет" },
        { id: "lo4", title: "Задача 4", description: "Выведите числа от 5 до 10", initialCode: "for i in range(5, 11):\n    print(i)", expectedOutput: "5\n6\n7\n8\n9\n10" },
        { id: "lo5", title: "Задача 5", description: "Выведите чётные числа от 2 до 10", initialCode: "for i in range(2, 11, 2):\n    print(i)", expectedOutput: "2\n4\n6\n8\n10" },
      ],
    },
    {
      id: "level2",
      title: "Уровень 2: Базовые",
      color: "text-primary",
      badgeColor: "bg-primary/10 text-primary border-primary/20",
      tasks: [
        { id: "lo6", title: "Задача 6", description: "Выведите квадр��т�� чисел от 1 до 5", initialCode: "for i in range(1, 6):\n    print(i ** 2)", expectedOutput: "1\n4\n9\n16\n25" },
        { id: "lo7", title: "Задача 7", description: "Найдите сумму чисел от 1 до 10", initialCode: "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)", expectedOutput: "55" },
        { id: "lo8", title: "Задача 8", description: "Выведите обратный отсчёт от 5 до 1", initialCode: "for i in range(5, 0, -1):\n    print(i)", expectedOutput: "5\n4\n3\n2\n1" },
        { id: "lo9", title: "Задача 9", description: "Выведите числа от 1 до 10, кратные 3", initialCode: "for i in range(1, 11):\n    if i % 3 == 0:\n        print(i)", expectedOutput: "3\n6\n9" },
        { id: "lo10", title: "Задача 10", description: "Найдите произведение чисел от 1 до 5 (факториал)", initialCode: "result = 1\nfor i in range(1, 6):\n    result *= i\nprint(result)", expectedOutput: "120" },
      ],
    },
    {
      id: "level3",
      title: "Уровень 3: Продвинутые",
      color: "text-[oklch(0.65_0.2_40)]",
      badgeColor: "bg-[oklch(0.65_0.2_40)]/10 text-[oklch(0.65_0.2_40)] border-[oklch(0.65_0.2_40)]/20",
      tasks: [
        { id: "lo11", title: "Задача 11", description: "Создайте таблицу умножения на 3 для чисел от 1 до 5. Выведите каждую строку в формате '3 * [число] = [результат]'.", initialCode: 'for i in range(1, 6):\n    print("3 *", i, "=", 3 * i)', expectedOutput: "3 * 1 = 3\n3 * 2 = 6\n3 * 3 = 9\n3 * 4 = 12\n3 * 5 = 15" },
        { id: "lo12", title: "Задача 12", description: "Найдите сумму всех чётных чисел от 1 до 20 включительно. Используйте range() с шагом 2 для перебора только чётных чисел.", initialCode: "total = 0\nfor i in range(2, 21, 2):\n    total += i\nprint(total)", expectedOutput: "110" },
        { id: "lo13", title: "Задача 13", description: "Используя цикл while (а не for), выведите числа от 1 до 5. Не забудьте увеличивать счётчик внутри цикла, чтобы избежать бесконечного цикла!", initialCode: "i = 1\nwhile i <= 5:\n    print(i)\n    i += 1", expectedOutput: "1\n2\n3\n4\n5" },
        { id: "lo14", title: "Задача 14", description: "Найдите первое число больше 10, которое делится на 7 без остатка. Используйте break для выхода из цикла после нахождения числа.", initialCode: 'for i in range(11, 100):\n    if i % 7 == 0:\n        print(i)\n        break', expectedOutput: "14" },
        { id: "lo15", title: "Задача 15", description: "Выведите только нечётные числа от 1 до 10. Используйте continue для пропуска чётных чисел (тех, у которых i % 2 == 0).", initialCode: "for i in range(1, 11):\n    if i % 2 == 0:\n        continue\n    print(i)", expectedOutput: "1\n3\n5\n7\n9" },
      ],
    },
  ],
}

interface PracticeTabProps {
  moduleId: string
}

export function PracticeTab({ moduleId }: PracticeTabProps) {
  
  
  const taskLevels = moduleTasks[moduleId] || moduleTasks.output

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-4xl font-bold text-foreground tracking-tight">
          Практика
        </h2>
        <p className="text-xl text-muted-foreground mt-2">
          Решаем задачи вместе — 15 задач по уровням сложности
        </p>
      </div>

      <div className="space-y-8">
        {taskLevels.map((level) => (
          <div key={level.id} className="space-y-4">
            <h3 className={cn("text-2xl font-semibold", level.color)}>
              {level.title}
            </h3>

<Accordion
  type="single"
  collapsible
  defaultValue=""
  className="space-y-3"
  >
              {level.tasks.map((task) => (
                <AccordionItem
                  key={task.id}
                  value={task.id}
                  className="border rounded-lg px-0 overflow-hidden bg-card"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <Badge
                        variant="outline"
                        className={cn("font-medium shrink-0", level.badgeColor)}
                      >
                        {task.title}
                      </Badge>
                      <span className="text-lg text-left font-normal">
                        {task.description}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-4 pt-2">
                      {task.hint && (
                        <div className="p-4 bg-muted/50 rounded-lg border border-muted-foreground/10">
                          <p className="text-base text-muted-foreground">
                            <span className="font-medium">Подсказка:</span>{" "}
                            {task.hint}
                          </p>
                        </div>
                      )}
                      <CodeEditor
                        initialCode={task.initialCode}
                        buttonText="Проверить решение"
                        mockOutput={task.expectedOutput}
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  )
}
