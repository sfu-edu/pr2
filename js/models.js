"use strict";

class Tariff {
    constructor(number, name, fee, minutes, sms, gb, minuteRate, smsRate, gbRate) {
        Object.defineProperties(this, {
            number: { value: number, enumerable: true },
            name: { value: name, enumerable: true }
        });
        this.fee = fee;
        this.minutes = minutes;
        this.sms = sms;
        this.gb = gb;
        this.minuteRate = minuteRate;
        this.smsRate = smsRate;
        this.gbRate = gbRate;
    }

    getInfo() {
        return `№${this.number} · ${this.name} · ${this.fee} ₽/мес.
${this.minutes} мин · ${this.sms} СМС · ${this.gb} ГБ
Сверх пакета
${this.minuteRate} ₽/мин · ${this.smsRate} ₽/СМС · ${this.gbRate} ₽/ГБ`;
    }

    calculateCost(client) {
        const calls = Math.max(0, client.minutes - this.minutes) * this.minuteRate;
        const messages = Math.max(0, client.sms - this.sms) * this.smsRate;
        const traffic = Math.round(Math.max(0, client.gb - this.gb) * 100) * this.gbRate / 100;
        const total = Math.round((this.fee + calls + messages + traffic) * 100) / 100;
        return { calls, messages, traffic, total };
    }
}

class Client {
    constructor(name, age, minutes, sms, gb, tariff) {
        this.name = name;
        this.age = age;
        this.minutes = minutes;
        this.sms = sms;
        this.gb = gb;
        this.tariff = tariff;
    }

    getInfo() {
        return `${this.name} · Возраст — ${this.age} · Тариф «${this.tariff.name}»
${this.minutes} мин · ${this.sms} СМС · ${this.gb} ГБ`;
    }
}
