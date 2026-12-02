// =========================================================
// БЛОК 1: ЧИСЛА
// =========================================================

// Задача 1: Сложение трёх чисел
function sumThree(a, b, c) {
    return a + b + c;
}

// Задача 2: Проверка на отрицательное число
function isNegative(num) {
    return num < 0;
}

// Задача 3: Умножение чисел
function multiply(a, b) {
    return a * b;
}

// Задача 4: Определение целого числа
function isInteger(num) {
    return Number.isInteger(num);
    }

// Задача 5: Подсчет процента
function percentage(total, percent) {
    return (total * percent) / 100;
}


// =========================================================
// БЛОК 2: СТРОКИ
// =========================================================

// Задача 1: Последний символ строки
function lastChar(str) {
    return str[str.length - 1];
}

// Задача 2: Преобразование строки в нижний регистр
function toLower(str) {
    return str.toLowerCase();
}

// Задача 3: Проверка вхождения подстроки
function contains(str, subStr) {
    return str.includes(subStr);
}

// Задача 4: Удвоение строки
function repeatTwice(str) {
    return str + str;
}

// Задача 5: Удаление пробелов с начала и конца строки
function trimSpaces(str) {
    return str.trim();
}


// =========================================================
// БЛОК 3: БУЛЕВЫ ЗНАЧЕНИЯ
// =========================================================

// Задача 1: Логическое "И НЕ"
function andNot(a, b) {
    return a && !b;
}

// Задача 2: Проверка значения
function isTrue(value) {
    return value === true;
}

// Задача 3: Сравнение двух логических значений
function isSame(a, b) {
    return a === b;
}

// Задача 4: Логическое исключающее "ИЛИ" (XOR)
function xor(a, b) {
    return a !== b;
    }

// Задача 5: Обратное значение
function toggle(value) {
    return !value;
}


// =========================================================
// БЛОК 4: ОБЪЕКТЫ
// =========================================================

// Задача 1: Проверка существования свойства
function hasKey(obj, key) {
    return obj.hasOwnProperty(key);
    }

// Задача 2: Получение всех ключей объекта
function getKeys(obj) {
    return Object.keys(obj).join(', ');
    }

// Задача 3: Сравнение двух объектов
function isEqual(obj1, obj2) {
    if (Object.keys(obj1).length !== Object.keys(obj2).length) {
        return false;
    }
    for (let key in obj1) {
        if (obj1.hasOwnProperty(key)) {
            if (!obj2.hasOwnProperty(key) || obj1[key] !== obj2[key]) {
                return false;
            }
        }
    }
    return true;
}

// Задача 4: Удаление свойства из объекта
function removeKey(obj, key) {
    delete obj[key];
    return obj;
    }

// Задача 5: Проверка значения свойства
function isValueEqual(obj, key, value) {
    return obj[key] === value;
}


// =========================================================
// БЛОК 5: МАССИВЫ
// =========================================================

// Задача 1: Создание массива из чисел
function createArray(start, end) {
    let arr = [];
    for (let i = start; i <= end; i++) {
        arr.push(i);
    }
    return arr;
}

// Задача 2: Проверка элемента в массиве
function containsElement(array, element) {
    return array.includes(element);
    }

// Задача 3: Длина массива
function getLength(array) {
    return array.length;
}

// Задача 4: Добавление элемента в конец массива
function addToEnd(array, element) {
    array.push(element);
    return array;
    }

// Задача 5: Получение последнего элемента массива
function getLastElement(array) {
    return array[array.length - 1];
}


// =========================================================
// БЛОК 6: FOREACH
// =========================================================

// Задача 1: Вывод всех элементов массива в консоль
function logElements(array) {
    array.forEach(item => console.log(item));
}

// Задача 2: Сумма чисел массива
function sumArray(array) {
    let sum = 0;
    array.forEach(item => sum += item);
    return sum;
}

// Задача 3: Преобразование строк в верхний регистр
function toUpperCaseArray(array) {
    array.forEach(item => console.log(item.toUpperCase()));
    }

// Задача 4: Подсчёт количества отрицательных чисел
function countNegatives(array) {
    let count = 0;
    array.forEach(item => {
        if (item < 0) count++;
    });
    return count;
}

// Задача 5: Проверка чётных чисел
function logEven(array) {
    array.forEach(item => {
        if (item % 2 === 0) console.log(item);
    });
}


// =========================================================
// БЛОК 7: MAP
// =========================================================

// Задача 1: Квадраты чисел
function squareNumbers(array) {
    return array.map(item => item * item);
}

// Задача 2: Удвоение элементов массива
function doubleElements(array) {
    return array.map(item => item * 2);
}

// Задача 3: Извлечение первых букв строк
function getFirstLetters(array) {
    return array.map(item => item[0]);
}

// Задача 4: Добавление префикса к строкам
function addPrefix(array, prefix) {
    return array.map(item => prefix + item);
}

// Задача 5: Приведение чисел к строкам
function numbersToStrings(array) {
    return array.map(item => String(item));
    }