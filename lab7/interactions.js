// =========================================================
// ОБРАБОТЧИКИ ДЛЯ ВСЕХ 35 ЗАДАЧ
// =========================================================

function getNum(id) {
    return Number(document.getElementById(id).value);
}

// Хелпер: получить строку из инпута
function getStr(id) {
    return document.getElementById(id).value;
}

// Хелпер: вывести результат
function output(id, text) {
    document.getElementById(id).innerHTML = text;
}

// Хелпер: превратить строку "1, 2, 3" в массив чисел
function parseArray(id) {
    return getStr(id).split(',').map(item => Number(item.trim()));
}

// Хелпер: превратить строку "a, b, c" в массив строк
function parseStringArray(id) {
    return getStr(id).split(',').map(item => item.trim());
}

// --- БЛОК 1 ---
function runSumThree() {
    const res = sumThree(getNum('t1-a'), getNum('t1-b'), getNum('t1-c'));
    output('res-t1', res);
}
function runIsNegative() {
    output('res-t2', isNegative(getNum('t2-num')) ? 'true (отрицательное)' : 'false (положительное или 0)');
}
function runMultiply() {
    output('res-t3', multiply(getNum('t3-a'), getNum('t3-b')));
}
function runIsInteger() {
    const raw = getStr('t4-num');
    output('res-t4', isInteger(Number(raw)) ? 'true (целое)' : 'false (дробное или не число)');
}
function runPercentage() {
    output('res-t5', percentage(getNum('t5-total'), getNum('t5-percent')));
}

// --- БЛОК 2 ---
function runLastChar() {
    output('res-t6', lastChar(getStr('t6-str')));
}
function runToLower() {
    output('res-t7', toLower(getStr('t7-str')));
}
function runContains() {
    output('res-t8', contains(getStr('t8-str'), getStr('t8-sub')) ? 'true (содержит)' : 'false (не содержит)');
}
function runRepeatTwice() {
    output('res-t9', repeatTwice(getStr('t9-str')));
}
function runTrimSpaces() {
    const original = getStr('t10-str');
    const trimmed = trimSpaces(original);
    output('res-t10', 'Было: "' + original + '"<br>Стало: "' + trimmed + '"');
}

// --- БЛОК 3 ---
function runAndNot() {
    const a = getStr('t11-a') === 'true';
    const b = getStr('t11-b') === 'true';
    output('res-t11', andNot(a, b));
}
function runIsTrue() {
    const raw = getStr('t12-val');
    const val = raw === 'true' ? true : (raw === '1' ? 1 : false);
    output('res-t12', isTrue(val) ? 'true (строго true)' : 'false (не true)');
}
function runIsSame() {
    const a = getStr('t13-a') === 'true';
    const b = getStr('t13-b') === 'true';
    output('res-t13', isSame(a, b));
}
function runXor() {
    const a = getStr('t14-a') === 'true';
    const b = getStr('t14-b') === 'true';
    output('res-t14', xor(a, b));
}
function runToggle() {
    const val = getStr('t15-val') === 'true';
    output('res-t15', toggle(val));
}

// --- БЛОК 4 ---
// --- БЛОК 4 ---
function runHasKey() {
    const testObj = { name: "Kate", age: 20, city: "Minsk" };
    const key = getStr('t16-key');
    const has = hasKey(testObj, key);
    output('res-t16', `Свойство "${key}" ${has ? '<b>есть</b>' : '<b>отсутствует</b>'} в объекте.`);
}

function runGetKeys() {
    const testObj = { name: "Kate", age: 20, city: "Minsk" };
    output('res-t17', 'Ключи: ' + getKeys(testObj));
}

function runIsEqual() {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { a: 1, b: 2 };
    const obj3 = { a: 1, b: 3 };
    const res1 = isEqual(obj1, obj2);
    const res2 = isEqual(obj1, obj3);
    output('res-t18',
        `obj1 и obj2: <b>${res1}</b><br>` +
        `obj1 и obj3: <b>${res2}</b>`
    );
}

function runRemoveKey() {
    const testObj = { name: "Kate", age: 20, city: "Minsk" };
    const key = getStr('t19-key');
    const oldObj = JSON.stringify(testObj);
    removeKey(testObj, key);
    output('res-t19',
        `До: ${oldObj}<br>` +
        `После: ${JSON.stringify(testObj)}`
    );
}

function runIsValueEqual() {
    const testObj = { name: "Kate", age: 20, city: "Minsk" };
    const key = getStr('t20-key');
    const val = getStr('t20-val');

    // Пытаемся привести введенное значение к числу, если это возможно
    const isNum = !isNaN(Number(val)) && val.trim() !== '';
    const parsedVal = isNum ? Number(val) : val;

    const res = isValueEqual(testObj, key, parsedVal);
    output('res-t20', `Значение свойства "${key}" ${res ? '<b>совпадает</b>' : '<b>НЕ совпадает</b>'} с "${val}".`);
}

// --- БЛОК 5 ---
function runCreateArray() {
    output('res-t21', '[' + createArray(getNum('t21-start'), getNum('t21-end')).join(', ') + ']');
}
function runContainsElement() {
    const arr = parseStringArray('t22-arr');
    const el = getStr('t22-el');
    output('res-t22', containsElement(arr, el) ? 'true (есть)' : 'false (нет)');
}
function runGetLength() {
    output('res-t23', getLength(parseStringArray('t23-arr')));
}
function runAddToEnd() {
    const arr = parseStringArray('t24-arr');
    addToEnd(arr, getStr('t24-el'));
    output('res-t24', '[' + arr.join(', ') + ']');
}
function runGetLastElement() {
    output('res-t25', getLastElement(parseStringArray('t25-arr')));
}

// --- БЛОК 6 ---

function runSumArray() {
    output('res-t27', sumArray(parseArray('t27-arr')));
}

// --- БЛОК 6 ---
function runLogElements() {
    const arr = parseArray('t26-arr');
    console.log("Вывод элементов:", arr);
    output('res-t26', 'В консоли: ' + arr.join(', ')); // Вывод прямо на страницу
}

function runToUpperCaseArray() {
    const arr = parseStringArray('t28-arr');
    const upper = arr.map(item => item.toUpperCase());
    console.log("Верхний регистр:", upper);
    output('res-t28', 'В консоли: ' + upper.join(', '));
}

function runLogEven() {
    const arr = parseArray('t30-arr');
    const even = arr.filter(item => item % 2 === 0); // Для вывода на страницу
    console.log("Чётные числа:", even);
    output('res-t30', 'В консоли: ' + even.join(', '));
}
function runCountNegatives() {
    output('res-t29', countNegatives(parseArray('t29-arr')));
}

// --- БЛОК 7 ---
function runSquareNumbers() {
    output('res-t31', '[' + squareNumbers(parseArray('t31-arr')).join(', ') + ']');
}
function runDoubleElements() {
    output('res-t32', '[' + doubleElements(parseArray('t32-arr')).join(', ') + ']');
}
function runGetFirstLetters() {
    output('res-t33', '[' + getFirstLetters(parseStringArray('t33-arr')).join(', ') + ']');
}
function runAddPrefix() {
    const arr = parseStringArray('t34-arr');
    const prefix = getStr('t34-prefix');
    output('res-t34', '[' + addPrefix(arr, prefix).join(', ') + ']');
}
function runNumbersToStrings() {
    const arr = parseArray('t35-arr');
    const res = numbersToStrings(arr);
    output('res-t35', '[' + res.join(', ') + '] (тип: ' + typeof res[0] + ')');
}