const tariffs = [
    new Tariff(101, "Старт", 350, 200, 50, 10, 3, 2, 60),
    new Tariff(102, "Ритм", 590, 500, 100, 30, 2, 2, 40),
    new Tariff(103, "Волна", 890, 1000, 200, 60, 1, 1, 30)
];

const clients = [
    new Client("Анна Орлова", 24, 260, 58, 12.5, tariffs[0]),
    new Client("Илья Соколов", 31, 420, 36, 22, tariffs[1]),
    new Client("Мария Белова", 42, 1000, 200, 60, tariffs[2]),
    new Client("Максим Ким", 19, 120, 8, 42.75, tariffs[1]),
    new Client("Ольга Миронова", 55, 390, 20, 5, tariffs[0])
];
