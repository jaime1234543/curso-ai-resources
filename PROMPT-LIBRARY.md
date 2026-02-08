# 📚 Biblioteca de Prompts — Curso AI

Prompts probados y optimizados para cada tipo de proyecto. Copia, pega y personaliza.

---

## 🌐 Landing Pages

### Landing básica
```
Crea una landing page profesional para [PRODUCTO].

INFORMACIÓN:
- Nombre: [nombre]
- Qué es: [descripción corta]
- Para quién: [cliente ideal]
- Precio: [precio]
- Beneficio principal: [transformación que ofrece]

SECCIONES:
1. Hero con título impactante y CTA
2. Problema que resuelves
3. Tu solución
4. 6 beneficios con emojis
5. Cómo funciona (3-4 pasos)
6. Testimonios (3)
7. Precio con lista de lo que incluye
8. FAQ (5 preguntas)
9. CTA final

DISEÑO:
- Tema oscuro, profesional
- Mobile-first, responsive
- Animaciones sutiles al scroll

Crea en carpeta "mi-landing" en el escritorio.
```

### Landing desde imagen de referencia
```
Mira esta imagen de referencia [arrastra imagen].

Crea una landing page similar pero para [TU PRODUCTO].

Cambios:
- Colores: [tus colores]
- Texto: sobre [tu tema]
- Mi marca: [tu nombre/logo]

Responsive, con animaciones suaves.
Carpeta "mi-landing" en el escritorio.
```

### Landing desde documento
```
Lee este documento [arrastra archivo].

Con esta información, crea una landing page que incluya:
- Hero con propuesta de valor
- Sección de beneficios (extrae del documento)
- Testimonios (inventa 3 realistas)
- Precio y CTA
- FAQ

Diseño moderno, responsive.
```

---

## 🤖 Bots de Telegram

### Bot de precios crypto
```
Crea un bot de Telegram para consultar precios crypto.

DATOS:
- Token: [TU_BOT_TOKEN]
- Chat ID: [TU_CHAT_ID]

COMANDOS:
/precio BTC - Precio de Bitcoin
/precio ETH SOL - Múltiples precios
/top - Top 10 por market cap
/fear - Fear & Greed Index

USA:
- CoinGecko API (gratis)
- node-telegram-bot-api

Crea en "crypto-bot" en el escritorio.
```

### Bot de alertas de precio
```
Crea bot de Telegram que alerte cuando crypto suba o baje.

DATOS:
- Token: [TU_BOT_TOKEN]
- Chat ID: [TU_CHAT_ID]

COMANDOS:
/alert BTC > 70000 - Alertar si BTC pasa de $70k
/alert SOL < 100 - Alertar si SOL baja de $100
/alerts - Ver alertas activas
/remove 1 - Eliminar alerta

FUNCIONALIDAD:
- Revisa precios cada 60 segundos
- Notifica cuando se cumple condición
- Guarda alertas en JSON local

Carpeta "alert-bot" en el escritorio.
```

### Bot wallet completo
```
Crea bot de Telegram para controlar wallet Solana.

DATOS:
- Token: [TU_BOT_TOKEN]
- Chat ID: [TU_CHAT_ID]
- Network: Devnet (pruebas)

COMANDOS:
/balance - Ver SOL y tokens
/send 0.1 SOL a [DIRECCIÓN] - Enviar
/receive - Mostrar mi dirección + QR
/buy 0.5 SOL de BONK - Swap via Jupiter
/sell todo mi BONK - Vender token

SEGURIDAD:
- Solo responde a mi Chat ID
- Confirmar antes de transacciones
- Link a Solscan después de cada tx

Carpeta "wallet-bot" en el escritorio.
```

---

## 🪙 Tokens y NFTs

### Crear token SPL (Solana)
```
Ayúdame a crear un token en Solana.

CONFIGURACIÓN:
- Nombre: [NOMBRE]
- Símbolo: [SÍMBOLO]
- Decimales: 9
- Supply: [CANTIDAD]
- Network: Devnet (pruebas)

PASOS:
1. Instalar Solana CLI si no tengo
2. Crear keypair para el mint
3. Crear el token
4. Mintear supply a mi wallet
5. Mostrar link en Solscan

Dame los comandos paso a paso.
```

### Crear colección NFT
```
Ayúdame a crear una colección NFT en Solana.

COLECCIÓN:
- Nombre: [NOMBRE]
- Cantidad: [NÚMERO] NFTs
- Imágenes: [tengo imágenes en carpeta X / genera placeholders]

FUNCIONALIDAD:
- Metadata correcta para marketplaces
- Royalties: [X]%
- Deploy en Devnet primero

Usa Metaplex o herramienta similar.
```

---

## 📊 Dashboards

### Dashboard de research crypto
```
Crea un dashboard de investigación crypto en el navegador.

SECCIONES:
1. Resumen del mercado (BTC, ETH, SOL + Fear & Greed)
2. Top movers (subidas y bajadas del día)
3. TVL de protocolos (DefiLlama)
4. Noticias crypto (CryptoPanic)
5. Wallet tracker (input para ver balance)

DISEÑO:
- Tema oscuro estilo terminal
- Fondo: #0a0a0a
- Texto: verde brillante
- Auto-refresh cada 60s

APIs gratis: CoinGecko, DefiLlama, Alternative.me

Carpeta "crypto-dashboard" en el escritorio.
```

### Dashboard de portafolio
```
Crea dashboard para trackear mi portafolio crypto.

MIS HOLDINGS:
- [X] BTC
- [X] ETH
- [X] SOL
- [lista tus tokens]

MOSTRAR:
- Valor total en USD
- Ganancia/pérdida del día
- Ganancia/pérdida total
- Gráfico de distribución (pie chart)
- Histórico de valor (si es posible)

Tema oscuro, responsive.
```

---

## 🛒 Tiendas y Pagos

### Tienda con checkout crypto
```
Crea una tienda online para vender [PRODUCTOS].

PRODUCTOS (ejemplo):
1. Producto A - $50
2. Producto B - $100
3. Producto C - $200

FUNCIONALIDAD:
- Grid de productos responsive
- Carrito de compras
- Checkout con crypto (USDC)

PAGO:
- Wallet Solana: [TU_WALLET]
- Wallet Base: [TU_WALLET]
- Generar QR code para cada pago
- Mostrar monto exacto en USDC

Diseño dark theme, profesional.
Carpeta "mi-tienda" en el escritorio.
```

### Verificador de pagos
```
Crea script para verificar pagos en Solana.

FUNCIONALIDAD:
- Input: wallet destino, monto esperado, minutos a buscar
- Consulta últimas transacciones
- Busca transferencia de USDC por ese monto
- Retorna true/false

EJEMPLO USO:
node verify-payment.mjs WALLET 50 10
(busca pago de $50 en últimos 10 min)

Usa @solana/web3.js
```

---

## 🔧 Utilidades

### Scraper de datos
```
Crea un scraper para extraer datos de [SITIO WEB].

QUÉ EXTRAER:
- [dato 1]
- [dato 2]
- [dato 3]

OUTPUT:
- Guardar en JSON
- Opción de exportar a CSV

Usa Puppeteer o Playwright.
Maneja errores y rate limits.
```

### Automatización de tareas
```
Crea script que automatice [TAREA].

PASOS:
1. [paso 1]
2. [paso 2]
3. [paso 3]

TRIGGER:
- Manual (node script.js)
- O cron cada [X] minutos/horas

Notificar a Telegram cuando complete.
Bot token: [TOKEN]
Chat ID: [CHAT_ID]
```

---

## 💡 Tips para Mejores Prompts

### Estructura ganadora
1. **Qué quieres** — Sé específico
2. **Contexto** — Tus datos, tokens, wallets
3. **Funcionalidad** — Lista de features
4. **Diseño** — Colores, estilo, responsive
5. **Output** — Dónde guardar archivos

### Iterar es clave
```
Agrega [nueva feature]
```
```
Cambia [elemento] a [nuevo valor]
```
```
El error es [error]. Arréglalo.
```

### Pedir explicación
```
Explícame qué hace cada parte del código.
```
```
¿Por qué elegiste esta librería?
```
```
¿Cómo puedo modificar esto para [caso de uso]?
```

---

## 🚀 Prompts Avanzados

### Multi-agente
```
Crea un sistema donde:
- Agente 1: Monitorea precios
- Agente 2: Analiza noticias
- Agente 3: Decide si comprar/vender

Los agentes se comunican entre sí.
Decisiones se loggean en archivo.
```

### Integración con APIs externas
```
Conecta con [API] para [funcionalidad].

API docs: [URL o descripción]
Mi API key: [KEY]

Maneja rate limits y errores.
Cachea respuestas [X] minutos.
```

---

*¿Tienes un prompt que funciona muy bien? Compártelo en el grupo y lo agregamos aquí.*
