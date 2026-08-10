/**
 * Отправка заявки с формы записи.
 *
 * Сейчас здесь mock-реализация: данные никуда не уходят, функция просто
 * имитирует сетевую задержку и возвращает успех.
 *
 * ────────────────────────────────────────────────────────────────────
 * МЕСТО ДЛЯ ПОДКЛЮЧЕНИЯ РЕАЛЬНОГО BACKEND
 * ────────────────────────────────────────────────────────────────────
 * Замените тело функции на запрос к вашему API, например:
 *
 *   const response = await fetch(import.meta.env.VITE_BOOKING_ENDPOINT, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(values),
 *   });
 *   return { ok: response.ok };
 *
 * Подойдёт любой обработчик: собственный сервер, serverless-функция,
 * Telegram Bot API, CRM или сервис форм. Никакие сторонние сервисы
 * по умолчанию не вызываются.
 */

export type BookingValues = {
  name: string;
  email: string;
  contact: string;
  message: string;
};

export type BookingResult = {
  ok: boolean;
};

export async function submitBooking(values: BookingValues): Promise<BookingResult> {
  // Демонстрационная задержка, чтобы показать состояние «Отправляем…».
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.info('[demo] Заявка с формы записи:', values);
  }

  return { ok: true };
}
