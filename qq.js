let drink = Number(prompt("Виберіть напій: 1 - Кава, 2 - Чай, 3 - Сік"))
let money = Number(prompt("Введіть гроші"))

let price = 0

switch (drink) {case 1:
        price = 30
        break
    case 2:
        price = 20
        break
    case 3:
        price = 25
        break
    default:
        console.log("Такого напою немає")}

if (drink >= 1 && drink <= 3)
     {if (money >= price) {console.log("Решта: " + (money - price) + " грн")
        console.log("Напій готується")}
         else {console.log("Недостатньо коштів")}}

let age = Number(prompt("Введіть свій вік"))

if (age < 0 || age > 120) {console.log("Помилка: нереальний вік")} else {let result
    result = age >= 16 ? "Доступ дозволено" : "Доступ заборонено"
    console.log(result)}

let grade = prompt("Введіть оцінку A, B, C, D або F")

switch (grade) {case "A":
        console.log("Відмінно")
        break
    case "B":
    case "C":
        console.log("Добре")
        break
    case "D":
        console.log("Задовільно")
        break
    case "F":
        console.log("Незадовільно")
        break
    default:
        console.log("Неправильна оцінка")}

let scholarship = grade == "F" ? "Стипендія відсутня" : "Призначено стипендію"

console.log(scholarship)
