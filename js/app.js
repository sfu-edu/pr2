"use strict";

function money(value) {
    return value.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
}

function addRow(container, label, value, tag = "div") {
    const row = document.createElement(tag);
    const price = document.createElement("strong");
    row.className = "row";
    row.textContent = label;
    price.textContent = money(value);
    row.append(price);
    container.append(row);
    return row;
}

function showBill(client) {
    const tariff = client.tariff;
    const bill = tariff.calculateCost(client);
    const charges = document.querySelector("#charges");
    const comparison = document.querySelector("#comparison");

    document.querySelector("#amount").textContent = money(bill.total);
    document.querySelector("#profile").textContent = client.getInfo();
    charges.replaceChildren();
    addRow(charges, "Абонентская плата", tariff.fee);
    addRow(charges, "Минуты сверх пакета", bill.calls);
    addRow(charges, "СМС сверх пакета", bill.messages);
    addRow(charges, "Интернет сверх пакета", bill.traffic);

    comparison.replaceChildren();
    for (const plan of tariffs) {
        addRow(comparison, plan.name, plan.calculateCost(client).total);
    }

    const buttons = document.querySelectorAll("#clients button");
    buttons.forEach(function (button, index) {
        button.setAttribute("aria-pressed", String(clients[index] === client));
    });
}

function displayClients() {
    const list = document.querySelector("#clients");
    let sum = 0;

    for (const client of clients) {
        const bill = client.tariff.calculateCost(client);
        sum += bill.total;
        const button = addRow(list, client.name, bill.total, "button");
        button.addEventListener("click", function () {
            showBill(client);
        });
    }

    document.querySelector("#sum").textContent = money(sum);
}

function displayTariffs() {
    for (const tariff of tariffs) {
        const card = document.createElement("article");
        card.textContent = tariff.getInfo();
        document.querySelector("#plans").append(card);
    }
}

displayClients();
displayTariffs();
showBill(clients[0]);
