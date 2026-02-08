# 🤖 Crypto Toolkit

Bot unificado para consultar precios, crear alertas y monitorear el mercado crypto.

## ✨ Funcionalidades

- 💰 **Precios en tiempo real** - Consulta precio, ATH, market cap de cualquier crypto
- 😱 **Fear & Greed Index** - Sentimiento del mercado con interpretación
- 🏆 **Top por Market Cap** - Los 10 (o más) cryptos más grandes
- 🔔 **Alertas de precio** - Notifica cuando crypto suba o baje de cierto precio
- 📱 **Telegram** - Recibe notificaciones en tu celular

## 🚀 Instalación

```bash
# Clona o descarga este folder
cd crypto-toolkit

# No hay dependencias externas! Solo Node.js 18+
```

## 📖 Uso

### Menú interactivo
```bash
node index.mjs
```

### Comandos directos
```bash
# Ver precio
node index.mjs price btc eth sol

# Fear & Greed
node index.mjs fear

# Top 10 cryptos
node index.mjs top

# Top 20 cryptos
node index.mjs top 20

# Crear alerta
node index.mjs alert btc > 70000
node index.mjs alert sol < 100
```

## ⚙️ Configuración Telegram (opcional)

Para recibir alertas en tu celular:

1. **Crea un bot** con @BotFather en Telegram
2. Copia el token que te da
3. **Obtén tu Chat ID:**
   - Manda cualquier mensaje a tu nuevo bot
   - Visita: `https://api.telegram.org/bot<TU_TOKEN>/getUpdates`
   - Busca `"chat":{"id":` y copia ese número
4. **Configura las variables:**
   ```bash
   cp .env.example .env
   # Edita .env con tu token y chat ID
   ```

## 🔧 Personalización

### Agregar más símbolos
Edita el objeto `SYMBOL_MAP` en `index.mjs`:
```javascript
const SYMBOL_MAP = {
  'btc': 'bitcoin',
  'eth': 'ethereum',
  // Agrega más aquí...
  'mi_token': 'coingecko-id-del-token',
};
```

### Cambiar intervalo de alertas
Busca `checkInterval` y cambia el valor (en milisegundos):
```javascript
const checkInterval = 60000; // 1 minuto
```

## 📊 APIs Usadas

| API | Qué trae | Límite |
|-----|----------|--------|
| CoinGecko | Precios, market data | 10-30 req/min |
| Alternative.me | Fear & Greed | Sin límite |
| Telegram | Notificaciones | Sin límite |

## 🛠️ Troubleshooting

**"Token no encontrado"**
- Verifica que el símbolo esté en CoinGecko
- Usa el ID de CoinGecko directamente (ej: "bitcoin" en vez de "btc")

**Alertas no llegan a Telegram**
- Verifica que el token sea correcto
- Verifica que hayas mandado al menos un mensaje al bot primero
- Verifica que el Chat ID sea correcto

## 📝 Licencia

MIT - Usa, modifica y comparte libremente.

---

Parte del [Curso AI](https://portal.madc.network/curso-ai) 🤖
