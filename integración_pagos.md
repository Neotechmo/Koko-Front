# Plan de Integración de Pagos en Frontend

## Resumen
Integrar el flujo de compra del frontend actual con el backend de carrito, cotización, creación de orden y Mercado Pago Checkout Pro, sin rehacer la app desde cero. La propuesta base es un flujo híbrido: el usuario explora el menú y arma su carrito desde la pantalla actual, abre un carrito lateral/modal para revisar productos y pasa a una vista dedicada de checkout; después del redirect de Mercado Pago aterriza en una pantalla de resultado/seguimiento de pago.

El plan asume un flujo guest-first, porque el frontend actual no tiene autenticación, y usa Checkout Pro por redirección con `initPoint`, que es lo que ya modela el backend.

## Cambios clave de implementación
### 1. Estado y modelo de compra
- Agregar una capa de estado de carrito separada del estado actual del menú.
- Persistir `cartToken` en almacenamiento local para reusar el carrito entre sesiones y volver a consultar `/cart/:cartToken`.
- Modelar en frontend los conceptos `Cart`, `CartItem`, `Fulfillment`, `Quote`, `Order`, `OrderStatus` y `PaymentPreference`.
- Mantener el menú actual como origen de items, pero convertir cada acción de “agregar” en una llamada real al backend de carrito en lugar de un estado local aislado.

### 2. Flujo de UI
- Mantener la pantalla actual del menú como home principal.
- Agregar acceso visible a carrito desde el header con contador de items.
- Implementar carrito en drawer/sheet usando componentes UI ya existentes del proyecto.
- Crear ruta dedicada de checkout para captura de datos mínimos:
  - nombre
  - teléfono
  - fulfillment (`pickup` o `delivery`)
  - dirección cuando aplique delivery
  - notas opcionales
- Crear ruta de resultado/estado de pago para leer `orderId` y refrescar `GET /checkout/orders/:orderId/status`.
- Mostrar estados claros:
  - carrito vacío
  - cotizando
  - orden creada
  - redirigiendo a Mercado Pago
  - pago pendiente
  - pago aprobado
  - pago rechazado/error

### 3. Integración con backend
- Inicialización:
  - al cargar la app, buscar `cartToken` local
  - si existe, consultar carrito
  - si no existe, crear carrito con `POST /cart`
- Carrito:
  - agregar item con `POST /cart/:cartToken/items`
  - editar cantidad con `PATCH /cart/:cartToken/items/:itemId`
  - eliminar item con `DELETE /cart/:cartToken/items/:itemId`
- Fulfillment:
  - guardar tipo de entrega y datos con `PATCH /cart/:cartToken/fulfillment`
- Checkout:
  - antes de permitir pagar, solicitar `POST /checkout/:cartToken/quote`
  - al confirmar datos, crear orden con `POST /checkout/:cartToken/order`
  - con `orderId`, pedir preferencia con `POST /checkout/orders/:orderId/mercado-pago/preference`
  - redirigir al `initPoint`
- Resultado:
  - al volver de Mercado Pago, consultar periódicamente el estado de la orden hasta obtener un estado final o timeout razonable
  - si queda `pending`, dejar opción de refrescar manualmente

### 4. Organización técnica en front
- Crear un servicio dedicado para checkout/pagos separado de `menu.ts`.
- Crear un provider o store de carrito para no sobrecargar `App.tsx`.
- Mover el `App.tsx` actual a un layout más limpio:
  - `MenuPage`
  - `CheckoutPage`
  - `PaymentResultPage`
- Centralizar mapeos y normalización de respuestas del backend para que la UI no dependa del shape crudo.
- Agregar manejo consistente de errores de red, timeouts y respuestas incompletas del backend.

## APIs, interfaces y contratos importantes
### Contratos frontend a modelar
- `Cart`
  - `cartToken`
  - `items`
  - `subtotal`
  - `fulfillment`
  - `currency`
- `CartItem`
  - `itemId`
  - `menuItemId`
  - `name`
  - `unitPrice`
  - `quantity`
  - `modifiers`
  - `lineTotal`
- `Fulfillment`
  - `type: pickup | delivery`
  - `address?`
  - `deliveryFee?`
- `Quote`
  - `subtotal`
  - `deliveryFee`
  - `total`
  - `currency`
- `Order`
  - `orderId`
  - `status`
  - `total`
  - `currency`
- `PaymentPreference`
  - `preferenceId`
  - `initPoint`
- `OrderStatus`
  - `orderId`
  - `status`
  - `paymentStatus`
  - `fulfillmentStatus`

### Rutas frontend nuevas
- `/`
  - menú actual + carrito lateral
- `/checkout`
  - revisión final, datos del cliente y confirmación
- `/checkout/result`
  - pantalla de estado post-pago
- Si el backend/redirect regresa parámetros útiles (`orderId`, `status`, etc.), la pantalla de resultado debe soportarlos por query params.

### Variables de entorno frontend
- `VITE_API_BASE_URL`
- Si se decide exponer branding o links de retorno desde front, documentar también:
  - URL base pública del frontend para armar retornos coherentes
- No usar `MERCADO_PAGO_PUBLIC_KEY` en esta fase si sólo habrá redirección a Checkout Pro; dejarla fuera salvo que luego se use SDK embebido.

## Casos de prueba y escenarios
- Crear carrito nuevo cuando no existe `cartToken`.
- Rehidratar carrito existente al recargar la app.
- Agregar, aumentar, disminuir y eliminar items del carrito.
- Cambiar entre `pickup` y `delivery` y recalcular quote.
- Bloquear avance a pago si falta dirección en delivery.
- Crear orden correctamente desde carrito válido.
- Redirigir a Mercado Pago usando `initPoint`.
- Volver desde Mercado Pago y reflejar estados:
  - `approved`
  - `pending`
  - `rejected`
  - `cancelled` o error equivalente
- Manejar carrito expirado o token inválido recreándolo sin romper la sesión.
- Manejar orden ya pagada si el usuario refresca la pantalla de resultado.
- Validar UX móvil:
  - carrito usable en drawer
  - checkout sin overflow
  - botón de pago visible y claro

## Supuestos y defaults elegidos
- Se usará flujo híbrido: carrito lateral en menú + páginas dedicadas para checkout y resultado.
- El primer release será guest-first; no se integra login ni merge de carritos salvo que luego se active auth.
- Mercado Pago se integrará con Checkout Pro por redirección, no embebido.
- El frontend confiará en los totales recalculados del backend; no hará cálculos monetarios finales como fuente de verdad.
- La pantalla de resultado consultará el backend para estado real de la orden en vez de confiar sólo en query params del redirect.
- Si un item del menú aún no trae personalizaciones completas, el carrito soportará primero items simples y dejará extensibilidad para modifiers después.
