#!/usr/bin/env node
/**
 * 🤖 Crypto Toolkit - Bot Unificado
 * 
 * Funcionalidades:
 * - Consulta de precios (CoinGecko)
 * - Fear & Greed Index
 * - Alertas de precio
 * - Balance de wallet (Solana)
 * - Notificaciones Telegram
 * 
 * Uso: node index.mjs [comando]
 * Comandos disponibles en el menú interactivo.
 */

import readline from 'readline';

const API_COINGECKO = 'https://api.coingecko.com/api/v3';
const API_FEAR_GREED = 'https://api.alternative.me/fng/';

// ========== CONFIGURACIÓN ==========
// Edita estas variables o usa .env
const CONFIG = {
  TELEGRAM_TOKEN: process.env.TELEGRAM_TOKEN || '',
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || '',
  SOLANA_RPC: process.env.SOLANA_RPC || 'https://api.mainnet-beta.solana.com',
};

// Mapeo de símbolos comunes
const SYMBOL_MAP = {
  'btc': 'bitcoin',
  'eth': 'ethereum',
  'sol': 'solana',
  'usdt': 'tether',
  'usdc': 'usd-coin',
  'bnb': 'binancecoin',
  'xrp': 'ripple',
  'ada': 'cardano',
  'doge': 'dogecoin',
  'avax': 'avalanche-2',
  'dot': 'polkadot',
  'link': 'chainlink',
  'uni': 'uniswap',
  'arb': 'arbitrum',
  'op': 'optimism',
  'sui': 'sui',
  'apt': 'aptos',
  'jup': 'jupiter-exchange-solana',
  'wif': 'dogwifcoin',
  'pepe': 'pepe',
  'bonk': 'bonk',
  'render': 'render-token',
  'near': 'near',
  'atom': 'cosmos',
};

// ========== UTILIDADES ==========

function formatNumber(num) {
  if (!num) return 'N/A';
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

function formatPrice(price) {
  if (!price) return 'N/A';
  if (price >= 1) return `$${price.toFixed(2)}`;
  if (price >= 0.01) return `$${price.toFixed(4)}`;
  return `$${price.toFixed(8)}`;
}

function colorize(text, color) {
  const colors = {
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
    reset: '\x1b[0m',
    bold: '\x1b[1m',
  };
  return `${colors[color] || ''}${text}${colors.reset}`;
}

// ========== FUNCIONES DE API ==========

async function getPrice(symbol) {
  const tokenId = SYMBOL_MAP[symbol.toLowerCase()] || symbol.toLowerCase();
  const url = `${API_COINGECKO}/simple/price?ids=${tokenId}&vs_currencies=usd&include_24hr_change=true`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    
    if (data[tokenId]) {
      return {
        symbol: symbol.toUpperCase(),
        price: data[tokenId].usd,
        change24h: data[tokenId].usd_24h_change,
      };
    }
    return null;
  } catch (err) {
    console.error(`Error fetching price: ${err.message}`);
    return null;
  }
}

async function getDetailedPrice(symbol) {
  const tokenId = SYMBOL_MAP[symbol.toLowerCase()] || symbol.toLowerCase();
  const url = `${API_COINGECKO}/coins/${tokenId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`;
  
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    const m = data.market_data;
    
    return {
      name: data.name,
      symbol: data.symbol.toUpperCase(),
      price: m.current_price?.usd,
      ath: m.ath?.usd,
      athChange: m.ath_change_percentage?.usd,
      marketCap: m.market_cap?.usd,
      rank: m.market_cap_rank,
      volume24h: m.total_volume?.usd,
      change24h: m.price_change_percentage_24h,
      change7d: m.price_change_percentage_7d,
      change30d: m.price_change_percentage_30d,
    };
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return null;
  }
}

async function getFearGreed() {
  try {
    const res = await fetch(API_FEAR_GREED);
    const data = await res.json();
    
    if (data.data && data.data[0]) {
      const fg = data.data[0];
      return {
        value: parseInt(fg.value),
        label: fg.value_classification,
        timestamp: new Date(fg.timestamp * 1000).toLocaleDateString(),
      };
    }
    return null;
  } catch (err) {
    console.error(`Error fetching Fear & Greed: ${err.message}`);
    return null;
  }
}

async function getTopCoins(limit = 10) {
  const url = `${API_COINGECKO}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.map(coin => ({
      rank: coin.market_cap_rank,
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      price: coin.current_price,
      change24h: coin.price_change_percentage_24h,
      marketCap: coin.market_cap,
    }));
  } catch (err) {
    console.error(`Error fetching top coins: ${err.message}`);
    return [];
  }
}

// ========== TELEGRAM ==========

async function sendTelegram(message) {
  if (!CONFIG.TELEGRAM_TOKEN || !CONFIG.TELEGRAM_CHAT_ID) {
    console.log('⚠️  Telegram no configurado. Agrega TELEGRAM_TOKEN y TELEGRAM_CHAT_ID.');
    return false;
  }
  
  const url = `https://api.telegram.org/bot${CONFIG.TELEGRAM_TOKEN}/sendMessage`;
  
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CONFIG.TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });
    return res.ok;
  } catch (err) {
    console.error(`Error sending Telegram: ${err.message}`);
    return false;
  }
}

// ========== COMANDOS ==========

async function cmdPrice(symbols) {
  console.log('\n' + colorize('📊 PRECIOS CRYPTO', 'bold'));
  console.log('─'.repeat(50));
  
  for (const symbol of symbols) {
    const data = await getDetailedPrice(symbol);
    if (data) {
      const changeColor = data.change24h >= 0 ? 'green' : 'red';
      const changeIcon = data.change24h >= 0 ? '🟢' : '🔴';
      
      console.log(`\n${colorize(data.name, 'cyan')} (${data.symbol})`);
      console.log(`💰 Precio:     ${formatPrice(data.price)}`);
      console.log(`📈 ATH:        ${formatPrice(data.ath)} (${data.athChange?.toFixed(1)}% desde ATH)`);
      console.log(`📊 Market Cap: ${formatNumber(data.marketCap)} (#${data.rank})`);
      console.log(`${changeIcon} 24h: ${colorize(data.change24h?.toFixed(2) + '%', changeColor)}`);
    } else {
      console.log(`❌ ${symbol}: No encontrado`);
    }
  }
}

async function cmdFearGreed() {
  console.log('\n' + colorize('😱 FEAR & GREED INDEX', 'bold'));
  console.log('─'.repeat(50));
  
  const fg = await getFearGreed();
  if (fg) {
    let emoji, color;
    if (fg.value <= 25) { emoji = '😱'; color = 'red'; }
    else if (fg.value <= 45) { emoji = '😰'; color = 'yellow'; }
    else if (fg.value <= 55) { emoji = '😐'; color = 'reset'; }
    else if (fg.value <= 75) { emoji = '😊'; color = 'green'; }
    else { emoji = '🤑'; color = 'green'; }
    
    console.log(`\n${emoji} ${colorize(fg.value.toString(), color)} - ${fg.label}`);
    console.log(`📅 Actualizado: ${fg.timestamp}`);
    
    // Interpretación
    if (fg.value <= 25) {
      console.log('\n💡 Miedo extremo = oportunidad histórica de compra');
    } else if (fg.value >= 75) {
      console.log('\n⚠️  Codicia extrema = considera tomar ganancias');
    }
  }
}

async function cmdTop(limit = 10) {
  console.log('\n' + colorize(`🏆 TOP ${limit} POR MARKET CAP`, 'bold'));
  console.log('─'.repeat(60));
  
  const coins = await getTopCoins(limit);
  
  console.log(`\n${'#'.padEnd(4)} ${'Símbolo'.padEnd(8)} ${'Precio'.padEnd(12)} ${'24h'.padEnd(10)} ${'Market Cap'}`);
  console.log('─'.repeat(60));
  
  for (const coin of coins) {
    const changeColor = coin.change24h >= 0 ? 'green' : 'red';
    const changeStr = `${coin.change24h >= 0 ? '+' : ''}${coin.change24h?.toFixed(1)}%`;
    
    console.log(
      `${coin.rank.toString().padEnd(4)} ` +
      `${coin.symbol.padEnd(8)} ` +
      `${formatPrice(coin.price).padEnd(12)} ` +
      `${colorize(changeStr.padEnd(10), changeColor)} ` +
      `${formatNumber(coin.marketCap)}`
    );
  }
}

async function cmdAlert(symbol, condition, target) {
  console.log(`\n🔔 Monitoreando ${symbol.toUpperCase()} ${condition} ${target}...`);
  console.log('Presiona Ctrl+C para detener.\n');
  
  const checkInterval = 60000; // 1 minuto
  
  const check = async () => {
    const data = await getPrice(symbol);
    if (!data) return;
    
    const triggered = condition === '>' 
      ? data.price > target 
      : data.price < target;
    
    process.stdout.write(`\r${data.symbol}: ${formatPrice(data.price)} | Target: ${condition}${target}   `);
    
    if (triggered) {
      const msg = `🚨 ALERTA: ${data.symbol} ${condition} $${target}\nPrecio actual: ${formatPrice(data.price)}`;
      console.log('\n\n' + colorize(msg, 'yellow'));
      await sendTelegram(msg);
      process.exit(0);
    }
  };
  
  await check();
  setInterval(check, checkInterval);
}

// ========== MENÚ INTERACTIVO ==========

function showMenu() {
  console.log('\n' + colorize('🤖 CRYPTO TOOLKIT', 'bold'));
  console.log('─'.repeat(40));
  console.log('1. Ver precio de crypto');
  console.log('2. Fear & Greed Index');
  console.log('3. Top 10 por market cap');
  console.log('4. Crear alerta de precio');
  console.log('5. Enviar mensaje a Telegram');
  console.log('0. Salir');
  console.log('─'.repeat(40));
}

async function interactive() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  
  const ask = (q) => new Promise(resolve => rl.question(q, resolve));
  
  while (true) {
    showMenu();
    const choice = await ask('\nOpción: ');
    
    switch (choice.trim()) {
      case '1':
        const symbols = await ask('Símbolos (ej: btc eth sol): ');
        await cmdPrice(symbols.split(' ').filter(Boolean));
        break;
        
      case '2':
        await cmdFearGreed();
        break;
        
      case '3':
        await cmdTop(10);
        break;
        
      case '4':
        const alertSymbol = await ask('Símbolo (ej: btc): ');
        const condition = await ask('Condición (> o <): ');
        const target = await ask('Precio target: ');
        rl.close();
        await cmdAlert(alertSymbol, condition, parseFloat(target));
        return;
        
      case '5':
        const msg = await ask('Mensaje: ');
        const sent = await sendTelegram(msg);
        console.log(sent ? '✅ Enviado' : '❌ Error al enviar');
        break;
        
      case '0':
        console.log('\n👋 ¡Hasta luego!');
        rl.close();
        return;
        
      default:
        console.log('❌ Opción no válida');
    }
  }
}

// ========== MAIN ==========

const args = process.argv.slice(2);

if (args.length === 0) {
  interactive();
} else {
  const cmd = args[0].toLowerCase();
  
  switch (cmd) {
    case 'price':
    case 'precio':
      cmdPrice(args.slice(1));
      break;
      
    case 'fear':
    case 'fg':
      cmdFearGreed();
      break;
      
    case 'top':
      cmdTop(parseInt(args[1]) || 10);
      break;
      
    case 'alert':
      if (args.length >= 4) {
        cmdAlert(args[1], args[2], parseFloat(args[3]));
      } else {
        console.log('Uso: node index.mjs alert <symbol> <> or <> <price>');
        console.log('Ejemplo: node index.mjs alert btc > 70000');
      }
      break;
      
    default:
      console.log('Comandos: price, fear, top, alert');
      console.log('O ejecuta sin argumentos para menú interactivo.');
  }
}
