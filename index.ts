// Способ получения: разрешены только эти две строки
type DeliveryMethod = "pickup" | "courier";

// Форма заказа: пять полей и их типы
interface Order {
  title: string; // название товара
  price: number; // цена одной единицы, рубли
  quantity: number; // количество
  delivery: DeliveryMethod; // способ получения
  urgent: boolean; // срочность
}

// Проверка значений во время выполнения.
// Возвращает null, если заказ корректный, иначе текст причины.
function validateOrder(order: Order): string | null {
  if (order.title.trim() === "") {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

// Расчёт: возвращает объект с четырьмя числами (тип выводится сам)
function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const delivery = order.delivery === "courier" ? 300 : 0;
  const urgency = order.urgent ? 500 : 0;
  const total = subtotal + delivery + urgency;
  return { subtotal, delivery, urgency, total };
}

// Печать: сначала проверка, потом либо расчёт, либо только ошибка
function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.title}»: ${error}`);
    return;
  }
  const r = calculateOrder(order);
  console.log(
    `${order.title} | подытог: ${r.subtotal} | доставка: ${r.delivery} | срочность: ${r.urgency} | итого: ${r.total}`
  );
}

// Четыре проверочных заказа в порядке таблицы
const orders: Order[] = [
  { title: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", urgent: false },
  { title: "Футболка", price: 1200, quantity: 2, delivery: "courier", urgent: true },
  { title: "Значок", price: 150, quantity: 0, delivery: "pickup", urgent: false },
  { title: "Плакат", price: -100, quantity: 1, delivery: "courier", urgent: false },
];

for (const order of orders) {
  printOrder(order);
}
