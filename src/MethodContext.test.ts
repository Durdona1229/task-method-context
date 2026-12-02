import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,

    // Явно указываем, что здесь может быть функция или null
    clickHandler: null as (() => void) | null,

    subscribe() {
        this.clickHandler = () => {
            this.count += 1;
        };
        EventEmitter.on('click', this.clickHandler);
    },

    unsubscribe() {
        if (this.clickHandler) {
            EventEmitter.off('click', this.clickHandler);
        }
    },
};

export const obj1 = {
    // Указываем, что аргументы — это массив any (или unknown)
    first(...args: any[]) {
        this.second(...args.reverse());
    },
    second() {
        // здесь ничего писать не нужно
    },
};
