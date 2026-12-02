import { EventEmitter } from './EventEmitter';

/*
1) В методе subscribe подпишитесь на событие click с помощью EventEmitter.on(eventName, callback).
В обработчике нужно увеличивать значение поля count на 1
2)В методе unsubscribe отпишитесь от события click с помощью EventEmitter.off(eventName, callback).
В качестве callback нужно передавать тот же самый обработчик, который был передан при подписке.
 */
export const obj = {
    count: 0,

    // Сохраняем обработчик в свойстве, чтобы использовать одну и ту же ссылку
    // при подписке и отписке
    clickHandler: null,

    subscribe() {
        // Создаем функцию-обработчик. Используем стрелочную функцию,
        // чтобы this указывал на obj (а не на EventEmitter)
        this.clickHandler = () => {
            this.count += 1;
        };
        EventEmitter.on('click', this.clickHandler);
    },

    unsubscribe() {
        // Передаем ту же самую функцию, которую сохранили при подписке
        if (this.clickHandler) {
            EventEmitter.off('click', this.clickHandler);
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
        // args - это массив [1, 2, 3]
        // reverse() переворачивает его в [3, 2, 1]
        // ... (spread) распаковывает обратно в аргументы
        this.second(...args.reverse());
    },
    second() {
        // здесь ничего писать не нужно
    },
};
