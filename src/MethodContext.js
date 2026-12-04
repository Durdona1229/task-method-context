import { EventEmitter } from './EventEmitter';

/*
1) В методе subscribe подпишитесь на событие click с помощью EventEmitter.on(eventName, callback).
В обработчике нужно увеличивать значение поля count на 1
2)В методе unsubscribe отпишитесь от события click с помощью EventEmitter.off(eventName, callback).
В качестве callback нужно передавать тот же самый обработчик, который был передан при подписке.
 */
export const obj = {
    count: 0,
    handler: null,

    subscribe() {
        // ВАЖНО: используем обычную функцию, а не стрелочную,
        // чтобы this указывал на obj
        this.handler = function () {
            this.count += 1;
        }.bind(this); // Привязываем this к obj

        EventEmitter.on('click', this.handler);
    },

    unsubscribe() {
        if (this.handler) {
            EventEmitter.off('click', this.handler);
            this.handler = null;
        }
    },
};

/*
Сделайте так, чтобы метод first вызывал метод second со своими аргументами, но в обратном порядке:

obj1.first(1, 2, 3);
// Внутренний вызов должен быть равносилен obj1.second(3, 2, 1)
 */
export const obj1 = {
    first(...args) {
        // Вызываем obj1.second напрямую, чтобы не зависеть от this
        obj1.second(...args.reverse());
    },
    second(...args) {
        // здесь ничего писать не нужно
    },
};
