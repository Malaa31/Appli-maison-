import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Wallet, PiggyBank, TrendingUp, Home, Coins, Plus, X,
  Edit2, Trash2, RefreshCw, ChevronRight, ArrowRight, ArrowLeft,
  Target, User, LayoutDashboard, Briefcase, Sparkles,
  Shield, Check, AlertCircle, Eye, EyeOff, Search, Zap,
  TrendingDown, BarChart3, Camera, Calculator, Banknote,
  Loader2, Info, Compass, ShieldAlert, Activity, Globe
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ReferenceLine, ReferenceDot, ResponsiveContainer, Tooltip as RTooltip } from 'recharts';

// =====================================================================
// CATALOGUE
// =====================================================================

const ETF_CATALOG = [
  { ticker: 'CW8.PA', name: 'Amundi MSCI World UCITS ETF Acc', isin: 'LU1681043599', ter: 0.38, pea: true, region: 'Monde', sector: 'Diversifié', currency: 'EUR', kind: 'etf', aliases: ['world', 'amundi world', 'msci world', 'cw8'] },
  { ticker: 'PCEW.PA', name: 'Amundi PEA Monde MSCI World UCITS ETF', isin: 'LU2089238385', ter: 0.25, pea: true, region: 'Monde', sector: 'Diversifié', currency: 'EUR', kind: 'etf', aliases: ['pea monde', 'pcew', 'amundi pea world'] },
  { ticker: 'PE500.PA', name: 'Amundi PEA S&P 500 UCITS ETF Acc', isin: 'FR0013412020', ter: 0.15, pea: true, region: 'États-Unis', sector: 'Large caps', currency: 'EUR', kind: 'etf', aliases: ['s&p 500', 'sp500', 'sp 500', 'pe500'] },
  { ticker: 'PANX.PA', name: 'Amundi PEA Nasdaq-100', isin: 'FR0011871128', ter: 0.30, pea: true, region: 'États-Unis', sector: 'Tech', currency: 'EUR', kind: 'etf', aliases: ['nasdaq', 'panx'] },
  { ticker: 'PRUS.PA', name: 'Amundi PEA Russell 2000', isin: 'LU1681038672', ter: 0.35, pea: true, region: 'États-Unis', sector: 'Small caps', currency: 'EUR', kind: 'etf', aliases: ['russell', 'russell 2000', 'prus'] },
  { ticker: 'PCEU.PA', name: 'Amundi PEA Stoxx Europe 600', isin: 'LU1681040223', ter: 0.07, pea: true, region: 'Europe', sector: 'Large caps', currency: 'EUR', kind: 'etf', aliases: ['stoxx', 'europe 600', 'pceu'] },
  { ticker: 'BNL.PA', name: 'BNP Paribas Easy Stoxx Europe 600', isin: 'FR0011550193', ter: 0.18, pea: true, region: 'Europe', sector: 'Large caps', currency: 'EUR', kind: 'etf', aliases: ['bnp europe', 'bnl', 'easy europe'] },
  { ticker: 'PAEEM.PA', name: 'Amundi PEA Émergent ESG Transition', isin: 'LU2300295199', ter: 0.20, pea: true, region: 'Émergents', sector: 'Diversifié', currency: 'EUR', kind: 'etf', aliases: ['emergent', 'emerging', 'paeem'] },
  { ticker: 'GLDM.PA', name: 'Amundi PEA NYSE Arca Gold Bugs', isin: 'LU2611731824', ter: 0.65, pea: true, region: 'Monde', sector: 'Mines aurifères', currency: 'EUR', kind: 'etf', aliases: ['gold', 'or', 'mines', 'gldm'] },
  { ticker: 'CMSE.PA', name: 'iShares Diversified Commodity Swap', isin: 'IE00BDFL4P12', ter: 0.46, pea: true, region: 'Monde', sector: 'Matières premières', currency: 'EUR', kind: 'etf', aliases: ['commodities', 'matières premières', 'cmse'] },
  { ticker: 'MC.PA', name: 'LVMH', isin: 'FR0000121014', region: 'France', sector: 'Luxe', currency: 'EUR', kind: 'stock', aliases: ['lvmh'] },
  { ticker: 'TTE.PA', name: 'TotalEnergies', isin: 'FR0000120271', region: 'France', sector: 'Énergie', currency: 'EUR', kind: 'stock', aliases: ['total'] },
  { ticker: 'OR.PA', name: "L'Oréal", isin: 'FR0000120321', region: 'France', sector: 'Cosmétiques', currency: 'EUR', kind: 'stock', aliases: ['loreal'] },
  { ticker: 'AI.PA', name: 'Air Liquide', isin: 'FR0000120073', region: 'France', sector: 'Chimie', currency: 'EUR', kind: 'stock', aliases: ['air liquide'] },
  { ticker: 'SAN.PA', name: 'Sanofi', isin: 'FR0000120578', region: 'France', sector: 'Pharma', currency: 'EUR', kind: 'stock', aliases: ['sanofi'] },
  { ticker: 'AIR.PA', name: 'Airbus', isin: 'NL0000235190', region: 'France', sector: 'Aéronautique', currency: 'EUR', kind: 'stock', aliases: ['airbus'] },
  { ticker: 'LAT.PA', name: 'Latécoère', isin: 'FR0000032278', region: 'France', sector: 'Aéronautique', currency: 'EUR', kind: 'stock', aliases: ['latecoere', 'latécoère'] },
  { ticker: 'AAPL', name: 'Apple', region: 'États-Unis', sector: 'Tech', currency: 'USD', kind: 'stock', aliases: ['apple'] },
  { ticker: 'NVDA', name: 'Nvidia', region: 'États-Unis', sector: 'Semi-conducteurs', currency: 'USD', kind: 'stock', aliases: ['nvidia'] },
  { ticker: 'BTC-EUR', name: 'Bitcoin', region: 'Monde', sector: 'Crypto', currency: 'EUR', kind: 'crypto', aliases: ['btc', 'bitcoin'] },
  { ticker: 'ETH-EUR', name: 'Ethereum', region: 'Monde', sector: 'Crypto', currency: 'EUR', kind: 'crypto', aliases: ['eth', 'ethereum'] },
];

// =====================================================================
// TYPES & PROFILS
// =====================================================================

const ASSET_TYPES = {
  pea: { label: 'Bourse · PEA / CTO / PEE', short: 'Bourse', icon: TrendingUp, hex: '#10b981', color: 'emerald', envelope: ['PEA', 'CTO', 'PEE', 'PER'], canSearch: true, canPhoto: true },
  av: { label: 'Assurance vie', short: 'AV', icon: Shield, hex: '#0ea5e9', color: 'sky' },
  livret: { label: "Livret d'épargne", short: 'Livret', icon: PiggyBank, hex: '#f59e0b', color: 'amber', types: ['Livret A', 'LDDS', 'LEP', 'CEL', 'PEL', 'Livret jeune', 'Autre'] },
  immo: { label: 'Immobilier', short: 'Immo', icon: Home, hex: '#f97316', color: 'orange', types: ['Résidence principale', 'Locatif', 'SCPI', 'Résidence secondaire'] },
  crypto: { label: 'Crypto', short: 'Crypto', icon: Coins, hex: '#8b5cf6', color: 'violet' },
  cash: { label: 'Cash / Compte', short: 'Cash', icon: Wallet, hex: '#71717a', color: 'zinc' },
  autre: { label: 'Autre actif', short: 'Autre', icon: Briefcase, hex: '#64748b', color: 'slate' },
  credit: { label: 'Crédit / Dette', short: 'Crédit', icon: Banknote, hex: '#ef4444', color: 'rose', isLiability: true, types: ['Prêt immobilier', 'Prêt à la consommation', 'Prêt auto', 'Crédit revolving', 'Prêt étudiant', 'Autre'] },
};

const RISK_PROFILES = [
  { id: 'prudent', label: 'Prudent', description: 'Protection du capital avant tout', targetAllocation: { equity: 25, bonds: 50, real_estate: 15, cash: 10 }, color: 'sky' },
  { id: 'equilibre', label: 'Équilibré', description: 'Croissance modérée, volatilité acceptée', targetAllocation: { equity: 50, bonds: 30, real_estate: 15, cash: 5 }, color: 'emerald' },
  { id: 'dynamique', label: 'Dynamique', description: 'Croissance forte, accepte les corrections', targetAllocation: { equity: 70, bonds: 10, real_estate: 15, cash: 5 }, color: 'amber' },
  { id: 'offensif', label: 'Offensif', description: 'Maximisation long terme, forte volatilité', targetAllocation: { equity: 85, bonds: 5, real_estate: 10, cash: 0 }, color: 'rose' },
];

// Cible régionale (look-through) recommandée pour un portefeuille équilibré défensif
const TARGET_REGIONAL = { US: 42, Europe: 30, Emergents: 8, Japon: 3, Autre: 2, Commodities: 8, FondsEuros: 7 };

// Décomposition régionale des grands indices (en transparence)
const REGION_DECOMPOSITION = {
  'Monde': { US: 0.71, Europe: 0.185, Japon: 0.06, Autre: 0.045 },
  'États-Unis': { US: 1.0 }, 'Europe': { Europe: 1.0 }, 'Émergents': { Emergents: 1.0 },
  'France': { Europe: 1.0 }, 'Asie': { Emergents: 0.7, Japon: 0.3 }, 'Japon': { Japon: 1.0 },
};

const SEED_ASSETS = [
  { id: 'seed_emergent', type: 'pea', data: { envelope: 'PEA', name: 'Amundi PEA Émergent ESG Transition', ticker: 'PAEEM.PA', isin: 'LU2300295199', quantity: 70, pru: 26.51, currentPrice: 35.58, sector: 'Diversifié', region: 'Émergents', currency: 'EUR', kind: 'etf', ter: 0.20 } },
  { id: 'seed_world', type: 'pea', data: { envelope: 'PEA', name: 'Amundi PEA Monde MSCI World Acc', ticker: 'PCEW.PA', isin: 'LU2089238385', quantity: 1229, pru: 5.65, currentPrice: 5.97, sector: 'Diversifié', region: 'Monde', currency: 'EUR', kind: 'etf', ter: 0.25 } },
  { id: 'seed_sp500', type: 'pea', data: { envelope: 'PEA', name: 'Amundi PEA S&P 500 Acc', ticker: 'PE500.PA', isin: 'FR0013412020', quantity: 88, pru: 48.48, currentPrice: 56.76, sector: 'Large caps', region: 'États-Unis', currency: 'EUR', kind: 'etf', ter: 0.15 } },
  { id: 'seed_stoxx600', type: 'pea', data: { envelope: 'PEA', name: 'BNP Easy Stoxx Europe 600 Cap.', ticker: 'BNL.PA', isin: 'FR0011550193', quantity: 168, pru: 20.06, currentPrice: 20.49, sector: 'Large caps', region: 'Europe', currency: 'EUR', kind: 'etf', ter: 0.18 } },
];

const DEFAULT_INDICATORS = {
  eurusd: { value: 1.089, change: 0.8, alert: '> 1,15 = $ qui s\'effrite' },
  gold: { value: 4512, change: 0.4, alert: 'Record historique = stress géopolitique' },
  bce: { value: 3.25, change: 0, alert: '+0,50 à +0,75 % attendu' },
  vix: { value: 22.4, change: 12, alert: '> 30 = panique' },
  ts: null,
};

// =====================================================================
// STORAGE & APIs
// =====================================================================

const storage = {
  async get(key) { try { if (typeof window !== 'undefined' && window.storage) { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : null; } } catch (e) { return null; } return null; },
  async set(key, val) { try { if (typeof window !== 'undefined' && window.storage) { await window.storage.set(key, JSON.stringify(val)); return true; } } catch (e) { return false; } return false; },
  async delete(key) { try { if (typeof window !== 'undefined' && window.storage) { await window.storage.delete(key); return true; } } catch (e) { return false; } return false; },
};

async function fetchPrice(ticker) {
  if (!ticker) return null;
  const sym = encodeURIComponent(ticker);
  const tries = [
    `https://corsproxy.io/?https%3A%2F%2Fquery1.finance.yahoo.com%2Fv8%2Ffinance%2Fchart%2F${sym}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${ticker}`)}`,
  ];
  for (const url of tries) {
    try {
      const r = await fetch(url); if (!r.ok) continue;
      const data = await r.json();
      const meta = data?.chart?.result?.[0]?.meta;
      if (meta?.regularMarketPrice) return { price: meta.regularMarketPrice, currency: meta.currency || 'EUR', prevClose: meta.previousClose, ts: Date.now() };
    } catch (e) { continue; }
  }
  return null;
}

async function fetchMarketIndicators() {
  const tickers = { eurusd: 'EURUSD=X', gold: 'GC=F', vix: '^VIX' };
  const out = { ...DEFAULT_INDICATORS };
  await Promise.all(Object.entries(tickers).map(async ([k, t]) => {
    const r = await fetchPrice(t);
    if (r) { const change = r.prevClose ? ((r.price - r.prevClose) / r.prevClose * 100) : 0; out[k] = { ...out[k], value: r.price, change }; }
  }));
  out.ts = Date.now();
  return out;
}

async function extractFromImage(base64, mediaType) {
  const prompt = `Analyse cette capture d'un actif financier. Renvoie UNIQUEMENT un JSON valide sans backticks :
{"name":"nom","ticker":"code","isin":"ISIN","quantity":nb,"currentPrice":€,"pru":€,"totalValue":€,"currency":"EUR/USD","envelope":"PEA/CTO"}
null si non visible. JSON uniquement.`;
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: mediaType, data: base64 } }, { type: "text", text: prompt }] }] })
  });
  if (!response.ok) throw new Error('API request failed');
  const data = await response.json();
  const text = data.content?.[0]?.text || '';
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}

// =====================================================================
// CALCULATEURS
// =====================================================================

const calcMensualite = (k, t, y) => { const r = (t/100)/12, n = y*12; return r === 0 ? k/n : (k*r)/(1-Math.pow(1+r,-n)); };
const calcCapaciteEmprunt = (mm, t, y) => { const r = (t/100)/12, n = y*12; return r === 0 ? mm*n : mm*(1-Math.pow(1+r,-n))/r; };

// =====================================================================
// UTILS
// =====================================================================

const fmtEUR = (n, opts = {}) => { if (n == null || isNaN(n)) return '—'; const { decimals = 0, sign = false } = opts; const s = Number(n).toLocaleString('fr-FR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }); return `${sign && n > 0 ? '+' : ''}${s} €`; };
const fmtPct = (n, d = 1) => n == null || isNaN(n) ? '—' : `${n > 0 ? '+' : ''}${n.toFixed(d)} %`;
const yearsBetween = (d1, d2) => !d1 ? 0 : (new Date(d2 || Date.now()) - new Date(d1)) / (365.25 * 24 * 3600 * 1000);
const uid = () => Math.random().toString(36).slice(2, 10);

async function resizeImage(file, maxW = 1024) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const ratio = Math.min(maxW / img.width, 1);
        const canvas = document.createElement('canvas');
        canvas.width = img.width * ratio; canvas.height = img.height * ratio;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => { const r2 = new FileReader(); r2.onload = () => { const dataUrl = r2.result; const base64 = dataUrl.split(',')[1]; resolve({ base64, dataUrl, type: 'image/jpeg' }); }; r2.readAsDataURL(blob); }, 'image/jpeg', 0.85);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// =====================================================================
// MOTEUR D'AGRÉGATION
// =====================================================================

function valueOfAsset(a) {
  if (!a) return 0;
  const d = a.data || {};
  switch (a.type) {
    case 'pea': return (parseFloat(d.quantity) || 0) * (parseFloat(d.currentPrice) || parseFloat(d.pru) || 0);
    case 'av': return (parseFloat(d.fondsEurosAmount) || 0) + (parseFloat(d.ucAmount) || 0);
    case 'livret': case 'cash': case 'autre': return parseFloat(d.amount) || 0;
    case 'immo': return parseFloat(d.valeurEstimee) || 0;
    case 'crypto': return (parseFloat(d.quantity) || 0) * (parseFloat(d.prixUnitaire) || 0);
    case 'credit': return -(parseFloat(d.capitalRestant) || 0);
    default: return 0;
  }
}

function gainOfAsset(a) {
  if (a.type !== 'pea') return null;
  const d = a.data || {};
  return ((parseFloat(d.quantity) || 0) * ((parseFloat(d.currentPrice) || 0) - (parseFloat(d.pru) || 0)));
}

function aggregateByClass(assets) {
  const agg = { equity: 0, bonds: 0, real_estate: 0, cash: 0 };
  for (const a of assets) {
    const v = valueOfAsset(a); if (v < 0) continue;
    if (a.type === 'pea' || a.type === 'crypto') agg.equity += v;
    else if (a.type === 'av') { const fe = parseFloat(a.data?.fondsEurosAmount) || 0; const uc = parseFloat(a.data?.ucAmount) || 0; agg.bonds += fe; agg.equity += uc * 0.7; agg.real_estate += uc * 0.3; }
    else if (a.type === 'livret' || a.type === 'cash' || a.type === 'autre') agg.cash += v;
    else if (a.type === 'immo') agg.real_estate += v;
  }
  return agg;
}

function lookthroughByRegion(assets) {
  const out = { US: 0, Europe: 0, Emergents: 0, Japon: 0, Autre: 0, Commodities: 0, FondsEuros: 0 };
  for (const a of assets) {
    const v = valueOfAsset(a); if (v < 0) continue;
    if (a.type === 'pea' || a.type === 'crypto') {
      const region = a.data?.region || 'Autre';
      const sector = (a.data?.sector || '').toLowerCase();
      if (sector.includes('matière') || sector.includes('commodi') || sector.includes('mines')) out.Commodities += v;
      else { const decomp = REGION_DECOMPOSITION[region] || { Autre: 1.0 }; for (const [k, w] of Object.entries(decomp)) out[k] += v * w; }
    } else if (a.type === 'av') { out.FondsEuros += parseFloat(a.data?.fondsEurosAmount) || 0; const uc = parseFloat(a.data?.ucAmount) || 0; out.Europe += uc * 0.4; out.US += uc * 0.6; }
  }
  return out;
}

function computeProtectionScores(allocation) {
  const total = Object.values(allocation).reduce((s, v) => s + v, 0);
  if (total === 0) return { taiwan: 0, dollar: 0, rates: 0 };
  const usExp = allocation.US / total, emExp = allocation.Emergents / total, commExp = allocation.Commodities / total, feExp = allocation.FondsEuros / total;
  // Choc Taïwan : pénalisé par exposition US (tech méga-caps) + EM (Chine). Bonus matières premières + fonds €.
  const taiwan = Math.max(0, Math.min(100, 100 - usExp * 100 - emExp * 70 + commExp * 50 + feExp * 30));
  // Baisse $ : pénalisé par exposition USD. Bonus or/commodities + Europe + fonds €.
  const dollar = Math.max(0, Math.min(100, 100 - usExp * 110 + commExp * 80 + feExp * 30 + (allocation.Europe / total) * 30));
  // Hausse taux € : pénalisé par tech growth US. Bonus fonds € (rendements remontent) + commodities.
  const rates = Math.max(0, Math.min(100, 100 - usExp * 70 + feExp * 80 + commExp * 30));
  return { taiwan: Math.round(taiwan), dollar: Math.round(dollar), rates: Math.round(rates) };
}

function computeStressScenarios(totalEquity, dca, rateAnnual = 0.075) {
  const r = rateAnnual / 12;
  return [-0.20, -0.30, -0.45].map(shock => {
    const loss = totalEquity * Math.abs(shock);
    let val = totalEquity * (1 + shock), n = 0;
    while (val < totalEquity && n < 240) { val = val * (1 + r) + dca; n++; }
    return { shock, loss, months: n };
  });
}

function computeMonthlyPlan(assets, dca) {
  const peaAssets = assets.filter(a => a.type === 'pea');
  const has = {
    world: peaAssets.some(a => /world|monde/i.test(a.data?.name || '')),
    sp500: peaAssets.some(a => /s.?p.?500/i.test(a.data?.name || '')),
    stoxx: peaAssets.some(a => /stoxx|europe.?600/i.test(a.data?.name || '')),
    emerging: peaAssets.some(a => /emerg|émerg/i.test(a.data?.name || '')),
    commodities: peaAssets.some(a => /(CMSE|matière|commodi)/i.test(`${a.data?.ticker} ${a.data?.sector}`)),
    russell: peaAssets.some(a => /(PRUS|russell)/i.test(`${a.data?.ticker} ${a.data?.name}`)),
    fondsEuros: assets.some(a => a.type === 'av' && parseFloat(a.data?.fondsEurosAmount) > 0),
  };
  const plan = [];
  if (has.world) plan.push({ emoji: '🌍', name: 'MSCI World', tag: 'CŒUR', tagColor: 'sky', pct: 33 });
  if (has.sp500 && has.world) plan.push({ emoji: '🇺🇸', name: 'S&P 500', tag: 'STOP', tagColor: 'rose', pct: 0 });
  else if (has.sp500) plan.push({ emoji: '🇺🇸', name: 'S&P 500', pct: 18 });
  if (has.stoxx) plan.push({ emoji: '🇪🇺', name: 'Stoxx Europe 600', tag: '+25 €', tagColor: 'sky', pct: 25 });
  if (has.emerging) plan.push({ emoji: '🌏', name: 'MSCI Emerging', pct: 5 });
  plan.push({ emoji: '🛢', name: 'Commodities (CMSE)', tag: has.commodities ? null : 'NEW', tagColor: 'emerald', pct: 20 });
  plan.push({ emoji: '🔬', name: 'Russell 2000', tag: has.russell ? null : 'NEW', tagColor: 'emerald', pct: 8 });
  plan.push({ emoji: '🛡', name: 'Fonds € AV BNP', tag: has.fondsEuros ? null : 'NEW', tagColor: 'emerald', pct: 9 });
  // Normaliser les pct pour que la somme = 100 et calculer les montants
  const totalPct = plan.reduce((s, p) => s + p.pct, 0);
  let allocated = 0;
  plan.forEach((p, i) => {
    if (i < plan.length - 1) { p.amount = Math.round((p.pct / totalPct) * dca / 10) * 10; allocated += p.amount; }
    else p.amount = dca - allocated; // ajustement sur la dernière ligne
  });
  return plan;
}

function projectionTrajectory(currentValue, dca, years, rate = 0.075) {
  const r = rate / 12, months = years * 12;
  const points = [];
  let val = currentValue, invested = currentValue;
  for (let y = 0; y <= years; y++) {
    points.push({ year: y, value: Math.round(val), invested: Math.round(invested) });
    for (let m = 0; m < 12 && y < years; m++) { val = val * (1 + r) + dca; invested += dca; }
  }
  return points;
}

// =====================================================================
// UI PRIMITIVES
// =====================================================================

const Card = ({ children, className = '', onClick }) => <div onClick={onClick} className={`bg-zinc-900/60 border border-zinc-800/80 rounded-2xl ${onClick ? 'cursor-pointer active:scale-[0.99] transition' : ''} ${className}`}>{children}</div>;

const Btn = ({ children, variant = 'primary', size = 'md', onClick, disabled, className = '', icon: Icon, type = 'button' }) => {
  const variants = { primary: 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400', ghost: 'bg-zinc-800/60 text-zinc-100 hover:bg-zinc-800', danger: 'bg-rose-500/20 text-rose-300 border border-rose-500/30', outline: 'border border-zinc-700 text-zinc-100' };
  const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-5 py-3.5 text-base' };
  return <button type={type} onClick={onClick} disabled={disabled} className={`font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-40 ${variants[variant]} ${sizes[size]} ${className}`}>{Icon && <Icon size={size === 'sm' ? 14 : 16} />}{children}</button>;
};

const Input = ({ label, value, onChange, type = 'text', placeholder, suffix, hint, required, autoFocus, leftIcon: LeftIcon }) => (
  <div className="space-y-1.5">
    {label && <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider">{label}{required && <span className="text-rose-400 ml-0.5">*</span>}</label>}
    <div className="relative">
      {LeftIcon && <LeftIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />}
      <input type={type} value={value ?? ''} autoFocus={autoFocus} onChange={(e) => onChange(type === 'number' ? (e.target.value === '' ? '' : parseFloat(e.target.value)) : e.target.value)} placeholder={placeholder} className={`w-full bg-zinc-900 border border-zinc-800 rounded-xl ${LeftIcon ? 'pl-10' : 'pl-3.5'} pr-3.5 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/60 transition text-sm`} />
      {suffix && <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-zinc-500 pointer-events-none">{suffix}</span>}
    </div>
    {hint && <p className="text-[11px] text-zinc-500">{hint}</p>}
  </div>
);

const Select = ({ label, value, onChange, options, required }) => (
  <div className="space-y-1.5">
    {label && <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider">{label}{required && <span className="text-rose-400 ml-0.5">*</span>}</label>}
    <select value={value ?? ''} onChange={(e) => onChange(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-3 text-zinc-100 focus:outline-none focus:border-emerald-500/60 transition text-sm appearance-none cursor-pointer" style={{ backgroundImage: 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="%2371717a" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>\')', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}>
      <option value="">— Sélectionner —</option>
      {options.map(opt => { const v = typeof opt === 'string' ? opt : opt.value; const l = typeof opt === 'string' ? opt : opt.label; return <option key={v} value={v}>{l}</option>; })}
    </select>
  </div>
);

const Tag = ({ children, color = 'zinc', size = 'sm' }) => {
  const colors = { emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25', sky: 'bg-sky-500/15 text-sky-300 border-sky-500/25', amber: 'bg-amber-500/15 text-amber-300 border-amber-500/25', rose: 'bg-rose-500/15 text-rose-300 border-rose-500/25', violet: 'bg-violet-500/15 text-violet-300 border-violet-500/25', orange: 'bg-orange-500/15 text-orange-300 border-orange-500/25', slate: 'bg-slate-500/15 text-slate-300 border-slate-500/25', zinc: 'bg-zinc-800 text-zinc-400 border-zinc-700' };
  const sizes = { xs: 'text-[10px] px-1.5 py-0.5', sm: 'text-[11px] px-2 py-0.5' };
  return <span className={`inline-flex items-center font-semibold tracking-wide uppercase rounded border ${colors[color] || colors.zinc} ${sizes[size]}`}>{children}</span>;
};

const Modal = ({ open, onClose, children, title }) => { if (!open) return null;
  return (<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm" onClick={onClose}>
    <div className="bg-zinc-950 border-t sm:border border-zinc-800 sm:rounded-2xl w-full sm:max-w-lg max-h-[92vh] overflow-y-auto animate-[slideUp_.25s_ease-out]" onClick={(e) => e.stopPropagation()}>
      <div className="sticky top-0 bg-zinc-950/95 backdrop-blur border-b border-zinc-900 px-5 py-4 flex items-center justify-between z-10">
        <h2 className="text-base font-semibold">{title}</h2>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400"><X size={18} /></button>
      </div>
      <div className="p-5">{children}</div>
    </div>
    <style>{`@keyframes slideUp{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
  </div>);
};

const Toast = ({ msg, type = 'success', onDone }) => { useEffect(() => { const t = setTimeout(onDone, 2600); return () => clearTimeout(t); }, [onDone]);
  const styles = { success: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300', error: 'bg-rose-500/20 border-rose-500/40 text-rose-300', info: 'bg-sky-500/20 border-sky-500/40 text-sky-300' };
  return <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60]"><div className={`px-4 py-2.5 rounded-xl border text-sm font-medium backdrop-blur ${styles[type]}`}>{msg}</div></div>;
};

const SectionTitle = ({ children, subtitle }) => (
  <div className="flex items-center justify-between mt-7 mb-3 px-1">
    <div className="flex items-center gap-2.5">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
      <h2 className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 font-semibold" style={{ fontFamily: 'Fraunces, serif' }}>{children}</h2>
    </div>
    {subtitle && <span className="text-[10px] text-zinc-600 uppercase tracking-wider">{subtitle}</span>}
  </div>
);

const EmptyState = ({ icon: Icon, title, hint, action }) => (
  <div className="text-center py-12 px-6">
    <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4"><Icon className="text-zinc-500" size={22} /></div>
    <h3 className="text-zinc-200 font-semibold mb-1">{title}</h3>
    <p className="text-zinc-500 text-sm mb-5">{hint}</p>
    {action}
  </div>
);

// Circular gauge for protection scores
const Gauge = ({ value, label, color = '#10b981', size = 84 }) => {
  const r = 30, c = 2 * Math.PI * r, offset = c * (1 - value / 100);
  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-3 text-center relative">
      <svg width={size} height={size} viewBox="0 0 80 80" className="mx-auto block">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#27272a" strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} transform="rotate(-90 40 40)" style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)' }} />
      </svg>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+8px)] pointer-events-none">
        <div className="font-medium text-xl leading-none" style={{ fontFamily: 'Fraunces, serif' }}>{value}</div>
        <div className="text-[8px] text-zinc-600 uppercase tracking-wider mt-0.5">/ 100</div>
      </div>
      <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold mt-1 leading-tight">{label}</p>
    </div>
  );
};

// =====================================================================
// ASSET SEARCH & SCREENSHOT IMPORT
// =====================================================================

function AssetSearch({ onSelect, kindFilter }) {
  const [query, setQuery] = useState('');
  const [loadingPrice, setLoadingPrice] = useState(null);
  const results = useMemo(() => {
    const filtered = kindFilter ? ETF_CATALOG.filter(e => kindFilter.includes(e.kind)) : ETF_CATALOG;
    if (!query) return filtered.slice(0, 8);
    const q = query.toLowerCase();
    return filtered.filter(e => e.name.toLowerCase().includes(q) || e.ticker.toLowerCase().includes(q) || (e.isin && e.isin.toLowerCase().includes(q)) || (e.aliases && e.aliases.some(a => a.toLowerCase().includes(q)))).slice(0, 15);
  }, [query, kindFilter]);
  const handleSelect = async (item) => { setLoadingPrice(item.ticker); const p = await fetchPrice(item.ticker); setLoadingPrice(null); onSelect({ ...item, currentPrice: p?.price || null, lastPriceUpdate: p?.ts || null }); };
  return (
    <div className="space-y-3">
      <Input value={query} onChange={setQuery} placeholder="Rechercher : world, sp500, latécoère…" leftIcon={Search} autoFocus />
      <div className="space-y-1.5">
        {!query && <p className="text-[10px] text-zinc-500 uppercase tracking-wider px-1 mb-1">Suggestions populaires</p>}
        {results.map((r) => (
          <button key={r.ticker} onClick={() => handleSelect(r)} disabled={loadingPrice === r.ticker} className="w-full flex items-center gap-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition text-left disabled:opacity-50">
            <div className="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center bg-zinc-800 border border-zinc-700">{r.kind === 'crypto' ? <Coins size={15} className="text-violet-400" /> : r.kind === 'etf' ? <BarChart3 size={15} className="text-emerald-400" /> : <TrendingUp size={15} className="text-sky-400" />}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{r.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap"><span className="text-[10px] font-mono text-zinc-500">{r.ticker}</span>{r.pea && <Tag size="xs" color="emerald">PEA</Tag>}<span className="text-[10px] text-zinc-500">{r.region} · {r.sector}</span></div>
            </div>
            {loadingPrice === r.ticker ? <Loader2 size={16} className="text-emerald-400 animate-spin" /> : <ChevronRight size={16} className="text-zinc-600" />}
          </button>
        ))}
        {results.length === 0 && <div className="text-center py-6"><p className="text-sm text-zinc-500">Aucun résultat</p><p className="text-xs text-zinc-600 mt-1">Essaie un autre mot-clé ou la saisie manuelle</p></div>}
      </div>
    </div>
  );
}

function ScreenshotImport({ onExtracted }) {
  const [preview, setPreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);
  const handleFile = async (file) => { if (!file) return; setError(null); const r = await resizeImage(file); setPreview(r); };
  const analyze = async () => { if (!preview) return; setAnalyzing(true); setError(null); try { const data = await extractFromImage(preview.base64, preview.type); onExtracted(data); } catch (e) { setError("L'analyse a échoué. Réessaie ou passe en saisie manuelle."); } finally { setAnalyzing(false); } };
  return (
    <div className="space-y-3">
      <input ref={inputRef} type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
      {!preview ? (
        <button onClick={() => inputRef.current?.click()} className="w-full border-2 border-dashed border-zinc-700 rounded-2xl p-8 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition group">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center group-hover:bg-emerald-500/15"><Camera className="text-zinc-400 group-hover:text-emerald-400" size={22} /></div>
            <div className="text-center"><p className="text-sm font-semibold mb-0.5">Importer une capture</p><p className="text-xs text-zinc-500 leading-relaxed">Photo de ton broker — l'IA extrait les infos.</p></div>
          </div>
        </button>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900"><img src={preview.dataUrl} alt="" className="w-full max-h-72 object-contain" /><button onClick={() => setPreview(null)} className="absolute top-2 right-2 bg-black/70 backdrop-blur p-1.5 rounded-lg"><X size={14} /></button></div>
          {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs p-3 rounded-xl flex items-start gap-2"><AlertCircle size={14} className="shrink-0 mt-0.5" /><p>{error}</p></div>}
          <div className="flex gap-2"><Btn variant="ghost" onClick={() => inputRef.current?.click()} className="flex-1">Changer</Btn><Btn onClick={analyze} disabled={analyzing} icon={analyzing ? Loader2 : Sparkles} className={`flex-1 ${analyzing ? '[&_svg]:animate-spin' : ''}`}>{analyzing ? 'Analyse…' : 'Analyser avec l\'IA'}</Btn></div>
        </div>
      )}
    </div>
  );
}

// =====================================================================
// ASSET FORM
// =====================================================================

function AssetForm({ initial, onSave, onCancel, onDelete }) {
  const [type, setType] = useState(initial?.type || '');
  const [mode, setMode] = useState('search');
  const [data, setData] = useState(initial?.data || {});
  const [fetchingPrice, setFetchingPrice] = useState(false);
  const config = type ? ASSET_TYPES[type] : null;
  useEffect(() => { if (initial) setMode('manual'); }, [initial]);
  const tryFetchPrice = async () => { if (!data.ticker) return; setFetchingPrice(true); const r = await fetchPrice(data.ticker); setFetchingPrice(false); if (r) setData({ ...data, currentPrice: r.price, currency: r.currency, lastPriceUpdate: r.ts }); else alert('Prix non récupéré.'); };
  const handleSearchSelect = (item) => { setData({ ...data, name: item.name, ticker: item.ticker, isin: item.isin, ter: item.ter, region: item.region, sector: item.sector, currency: item.currency, currentPrice: item.currentPrice, lastPriceUpdate: item.lastPriceUpdate, kind: item.kind, pea: item.pea }); setMode('manual'); };
  const handlePhotoExtract = (ex) => { setData({ ...data, name: ex.name || data.name, ticker: ex.ticker || data.ticker, isin: ex.isin || data.isin, quantity: ex.quantity || data.quantity, currentPrice: ex.currentPrice || data.currentPrice, pru: ex.pru || data.pru, currency: ex.currency || data.currency, envelope: ex.envelope || data.envelope }); setMode('manual'); };
  const submit = () => onSave({ id: initial?.id || uid(), type, data, createdAt: initial?.createdAt || Date.now(), updatedAt: Date.now() });
  const canSave = () => {
    if (!type) return false;
    if (type === 'pea') return data.name && data.quantity && data.pru;
    if (type === 'av') return data.name && (data.fondsEurosAmount || data.ucAmount);
    if (type === 'livret') return data.type && data.amount;
    if (type === 'immo') return data.name && data.valeurEstimee;
    if (type === 'crypto') return data.ticker && data.quantity && data.prixUnitaire;
    if (type === 'cash' || type === 'autre') return data.name && data.amount;
    if (type === 'credit') return data.name && data.capitalRestant && data.mensualite;
    return false;
  };

  if (!type) return (
    <div className="space-y-2.5">
      <p className="text-sm text-zinc-400 mb-4">Quel type d'élément ajoutes-tu ?</p>
      {Object.entries(ASSET_TYPES).map(([k, t]) => (
        <button key={k} onClick={() => setType(k)} className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition text-left">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${t.hex}20`, border: `1px solid ${t.hex}30` }}><t.icon size={18} style={{ color: t.hex }} /></div>
          <div className="flex-1"><p className="font-semibold text-sm">{t.label}</p>{t.isLiability && <p className="text-[10px] text-rose-400 mt-0.5">Passif</p>}{t.canSearch && <p className="text-[10px] text-emerald-400 mt-0.5">✨ Recherche + capture d'écran</p>}</div>
          <ChevronRight size={16} className="text-zinc-600" />
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2"><button onClick={() => { setType(''); setMode('search'); }} className="text-zinc-500 hover:text-zinc-300"><ArrowLeft size={16} /></button><Tag color={config.color}>{config.label}</Tag></div>

      {!initial && (config.canSearch || config.canPhoto) && (
        <div className="grid grid-cols-3 gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
          {[{ id: 'search', icon: Search, label: 'Recherche' }, { id: 'photo', icon: Camera, label: 'Photo' }, { id: 'manual', icon: Edit2, label: 'Manuel' }].map(t => (
            <button key={t.id} onClick={() => setMode(t.id)} className={`py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 ${mode === t.id ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400'}`}><t.icon size={13} />{t.label}</button>
          ))}
        </div>
      )}

      {mode === 'search' && config.canSearch && !initial && <AssetSearch onSelect={handleSearchSelect} kindFilter={type === 'pea' ? ['etf', 'stock'] : null} />}
      {mode === 'photo' && config.canPhoto && !initial && <ScreenshotImport onExtracted={handlePhotoExtract} />}

      {(mode === 'manual' || initial || (!config.canSearch && !config.canPhoto)) && (<>
        {type === 'pea' && (<>
          <Select label="Enveloppe" value={data.envelope} onChange={(v) => setData({ ...data, envelope: v })} options={config.envelope} required />
          <Input label="Nom" value={data.name} onChange={(v) => setData({ ...data, name: v })} placeholder="Amundi MSCI World" required />
          <div className="grid grid-cols-2 gap-3"><Input label="Ticker" value={data.ticker} onChange={(v) => setData({ ...data, ticker: v })} placeholder="CW8.PA" /><Input label="ISIN" value={data.isin} onChange={(v) => setData({ ...data, isin: v })} /></div>
          <Btn variant="ghost" size="sm" onClick={tryFetchPrice} disabled={!data.ticker || fetchingPrice} icon={fetchingPrice ? Loader2 : Zap} className={`w-full ${fetchingPrice ? '[&_svg]:animate-spin' : ''}`}>{fetchingPrice ? 'Récupération…' : 'Récupérer le prix'}</Btn>
          <div className="grid grid-cols-2 gap-3"><Input label="Quantité" type="number" value={data.quantity} onChange={(v) => setData({ ...data, quantity: v })} required /><Input label="Prix moyen achat" type="number" value={data.pru} onChange={(v) => setData({ ...data, pru: v })} suffix="€" required /></div>
          <Input label="Prix actuel" type="number" value={data.currentPrice} onChange={(v) => setData({ ...data, currentPrice: v, lastPriceUpdate: Date.now() })} suffix="€" hint={data.lastPriceUpdate ? `Maj : ${new Date(data.lastPriceUpdate).toLocaleString('fr-FR')}` : ''} />
          <div className="grid grid-cols-3 gap-2"><Input label="Secteur" value={data.sector} onChange={(v) => setData({ ...data, sector: v })} /><Input label="Région" value={data.region} onChange={(v) => setData({ ...data, region: v })} /><Input label="TER %" type="number" value={data.ter} onChange={(v) => setData({ ...data, ter: v })} /></div>
        </>)}
        {type === 'av' && (<>
          <Input label="Nom du contrat" value={data.name} onChange={(v) => setData({ ...data, name: v })} required />
          <Input label="Assureur" value={data.assureur} onChange={(v) => setData({ ...data, assureur: v })} />
          <Input label="Date d'ouverture" type="date" value={data.dateOuverture} onChange={(v) => setData({ ...data, dateOuverture: v })} hint="Antériorité fiscale" />
          <div className="grid grid-cols-2 gap-3"><Input label="Fonds €" type="number" value={data.fondsEurosAmount} onChange={(v) => setData({ ...data, fondsEurosAmount: v })} suffix="€" /><Input label="Rendement F€" type="number" value={data.fondsEurosRendement} onChange={(v) => setData({ ...data, fondsEurosRendement: v })} suffix="%" /></div>
          <Input label="UC montant" type="number" value={data.ucAmount} onChange={(v) => setData({ ...data, ucAmount: v })} suffix="€" />
          <Input label="UC détail" value={data.ucDescription} onChange={(v) => setData({ ...data, ucDescription: v })} />
        </>)}
        {type === 'livret' && (<>
          <Select label="Type" value={data.type} onChange={(v) => setData({ ...data, type: v })} options={config.types} required />
          <div className="grid grid-cols-2 gap-3"><Input label="Montant" type="number" value={data.amount} onChange={(v) => setData({ ...data, amount: v })} suffix="€" required /><Input label="Taux" type="number" value={data.taux} onChange={(v) => setData({ ...data, taux: v })} suffix="%" /></div>
        </>)}
        {type === 'immo' && (<>
          <Select label="Type" value={data.type} onChange={(v) => setData({ ...data, type: v })} options={config.types} required />
          <Input label="Désignation" value={data.name} onChange={(v) => setData({ ...data, name: v })} required />
          <Input label="Adresse" value={data.adresse} onChange={(v) => setData({ ...data, adresse: v })} />
          <Input label="Valeur estimée" type="number" value={data.valeurEstimee} onChange={(v) => setData({ ...data, valeurEstimee: v })} suffix="€" required />
          <div className="grid grid-cols-2 gap-3"><Input label="Crédit restant" type="number" value={data.creditRestant} onChange={(v) => setData({ ...data, creditRestant: v })} suffix="€" /><Input label="Mensualité" type="number" value={data.mensualite} onChange={(v) => setData({ ...data, mensualite: v })} suffix="€" /></div>
          {data.type === 'Locatif' && <Input label="Loyer mensuel" type="number" value={data.loyer} onChange={(v) => setData({ ...data, loyer: v })} suffix="€" />}
        </>)}
        {type === 'crypto' && (<>
          <Input label="Ticker" value={data.ticker} onChange={(v) => setData({ ...data, ticker: v })} placeholder="BTC, ETH" required />
          <div className="grid grid-cols-2 gap-3"><Input label="Quantité" type="number" value={data.quantity} onChange={(v) => setData({ ...data, quantity: v })} required /><Input label="Prix unitaire" type="number" value={data.prixUnitaire} onChange={(v) => setData({ ...data, prixUnitaire: v })} suffix="€" required /></div>
        </>)}
        {type === 'cash' && (<>
          <Input label="Nom du compte" value={data.name} onChange={(v) => setData({ ...data, name: v })} required />
          <Input label="Solde" type="number" value={data.amount} onChange={(v) => setData({ ...data, amount: v })} suffix="€" required />
        </>)}
        {type === 'autre' && (<>
          <Input label="Désignation" value={data.name} onChange={(v) => setData({ ...data, name: v })} required />
          <Input label="Valeur" type="number" value={data.amount} onChange={(v) => setData({ ...data, amount: v })} suffix="€" required />
        </>)}
        {type === 'credit' && (<>
          <Select label="Type" value={data.type} onChange={(v) => setData({ ...data, type: v })} options={config.types} required />
          <Input label="Désignation" value={data.name} onChange={(v) => setData({ ...data, name: v })} required />
          <Input label="Prêteur" value={data.preteur} onChange={(v) => setData({ ...data, preteur: v })} />
          <div className="grid grid-cols-2 gap-3"><Input label="Capital initial" type="number" value={data.capitalInitial} onChange={(v) => setData({ ...data, capitalInitial: v })} suffix="€" /><Input label="Capital restant" type="number" value={data.capitalRestant} onChange={(v) => setData({ ...data, capitalRestant: v })} suffix="€" required /></div>
          <div className="grid grid-cols-3 gap-2"><Input label="Taux" type="number" value={data.taux} onChange={(v) => setData({ ...data, taux: v })} suffix="%" /><Input label="Mensualité" type="number" value={data.mensualite} onChange={(v) => setData({ ...data, mensualite: v })} suffix="€" required /><Input label="Durée" type="number" value={data.dureeRestante} onChange={(v) => setData({ ...data, dureeRestante: v })} suffix="ans" /></div>
        </>)}
      </>)}

      {(mode === 'manual' || initial) && (
        <div className="flex gap-3 pt-4 border-t border-zinc-900">
          {initial && <Btn variant="danger" onClick={() => onDelete(initial.id)} icon={Trash2}>Supprimer</Btn>}
          <Btn variant="ghost" onClick={onCancel} className="flex-1">Annuler</Btn>
          <Btn onClick={submit} disabled={!canSave()} className="flex-1">{initial ? 'Enregistrer' : 'Ajouter'}</Btn>
        </div>
      )}
    </div>
  );
}

// =====================================================================
// SCREEN : ONBOARDING
// =====================================================================

function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: '', age: '', profession: '', incomeMonthly: '', riskProfile: '', goal: { amount: 100000, horizon: 10, dca: 600 } });
  const canNext = () => { if (step === 0) return data.name.length >= 2; if (step === 1) return data.age && data.incomeMonthly; if (step === 2) return !!data.riskProfile; if (step === 3) return data.goal.amount && data.goal.horizon && data.goal.dca >= 0; return false; };
  const finish = async () => { const p = { ...data, createdAt: Date.now() }; await storage.set('wealth:profile', p); onDone(p); };
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <div className="pt-12 px-6 pb-6">
        <div className="flex gap-1.5 mb-4">{[0,1,2,3].map((i) => <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-emerald-500' : 'bg-zinc-800'}`} />)}</div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-400 font-semibold">Étape {step + 1} / 4</p>
      </div>
      <div className="flex-1 px-6 pb-6 overflow-y-auto">
        {step === 0 && (<div className="space-y-6">
          <div><h1 className="text-4xl font-medium leading-tight mb-3" style={{ fontFamily: 'Fraunces, serif' }}>Bienvenue.</h1><p className="text-zinc-400 leading-relaxed">Pilotage patrimoine : bourse, immo, AV, livrets, crédits. Agrégation en transparence, jauges de protection, simulateurs.</p></div>
          <div className="grid grid-cols-2 gap-3 my-7">{[{ ic: Compass, t: 'Multi-actifs' }, { ic: Camera, t: 'IA + recherche' }, { ic: ShieldAlert, t: 'Protection' }, { ic: Calculator, t: 'Simulateurs' }].map((f, i) => (<Card key={i} className="p-3.5"><f.ic className="text-emerald-400 mb-2" size={18} /><p className="text-sm font-semibold">{f.t}</p></Card>))}</div>
          <Input label="Comment t'appelles-tu ?" value={data.name} onChange={(v) => setData({ ...data, name: v })} placeholder="Prénom" required autoFocus />
        </div>)}
        {step === 1 && (<div className="space-y-5">
          <div><h1 className="text-3xl font-medium leading-tight mb-2" style={{ fontFamily: 'Fraunces, serif' }}>Parle-moi de toi</h1></div>
          <Input label="Âge" type="number" value={data.age} onChange={(v) => setData({ ...data, age: v })} suffix="ans" required />
          <Input label="Profession" value={data.profession} onChange={(v) => setData({ ...data, profession: v })} />
          <Input label="Revenu net mensuel" type="number" value={data.incomeMonthly} onChange={(v) => setData({ ...data, incomeMonthly: v })} suffix="€" required />
        </div>)}
        {step === 2 && (<div className="space-y-5">
          <div><h1 className="text-3xl font-medium leading-tight mb-2" style={{ fontFamily: 'Fraunces, serif' }}>Quel investisseur ?</h1></div>
          <div className="space-y-2.5">{RISK_PROFILES.map((p) => (
            <button key={p.id} onClick={() => setData({ ...data, riskProfile: p.id })} className={`w-full text-left p-4 rounded-2xl border ${data.riskProfile === p.id ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-zinc-900/60 border-zinc-800'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1"><p className="font-semibold mb-0.5">{p.label}</p><p className="text-xs text-zinc-500 mb-2">{p.description}</p></div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${data.riskProfile === p.id ? 'border-emerald-500 bg-emerald-500' : 'border-zinc-700'}`}>{data.riskProfile === p.id && <Check size={12} className="text-zinc-950" strokeWidth={3} />}</div>
              </div>
            </button>))}</div>
        </div>)}
        {step === 3 && (<div className="space-y-5">
          <div><h1 className="text-3xl font-medium leading-tight mb-2" style={{ fontFamily: 'Fraunces, serif' }}>Ton objectif chiffré</h1></div>
          <Input label="Montant cible" type="number" value={data.goal.amount} onChange={(v) => setData({ ...data, goal: { ...data.goal, amount: v } })} suffix="€" required />
          <Input label="Horizon" type="number" value={data.goal.horizon} onChange={(v) => setData({ ...data, goal: { ...data.goal, horizon: v } })} suffix="ans" required />
          <Input label="DCA mensuel" type="number" value={data.goal.dca} onChange={(v) => setData({ ...data, goal: { ...data.goal, dca: v } })} suffix="€" required />
        </div>)}
      </div>
      <div className="border-t border-zinc-900 px-6 py-4 flex gap-3">
        {step > 0 && <Btn variant="ghost" onClick={() => setStep(step - 1)} icon={ArrowLeft}>Retour</Btn>}
        <Btn onClick={() => step < 3 ? setStep(step + 1) : finish()} disabled={!canNext()} icon={step === 3 ? Sparkles : ArrowRight} className="flex-1">{step === 3 ? 'Démarrer' : 'Continuer'}</Btn>
      </div>
    </div>
  );
}

// =====================================================================
// SCREEN : DASHBOARD
// =====================================================================

function Dashboard({ profile, assets, onAddAsset, onNavigate, refreshing, onRefresh }) {
  const totalActifs = useMemo(() => assets.filter(a => !ASSET_TYPES[a.type]?.isLiability).reduce((s, a) => s + valueOfAsset(a), 0), [assets]);
  const totalDettes = useMemo(() => Math.abs(assets.filter(a => ASSET_TYPES[a.type]?.isLiability).reduce((s, a) => s + valueOfAsset(a), 0)), [assets]);
  const patrimoineNet = totalActifs - totalDettes;
  const totalGain = useMemo(() => assets.reduce((s, a) => s + (gainOfAsset(a) || 0), 0), [assets]);
  const invested = useMemo(() => assets.filter(a => a.type === 'pea').reduce((s, a) => s + (parseFloat(a.data?.quantity) || 0) * (parseFloat(a.data?.pru) || 0), 0), [assets]);
  const gainPct = invested > 0 ? (totalGain / invested) * 100 : 0;

  const goal = profile?.goal || { amount: 100000, horizon: 10, dca: 600 };
  const progress = patrimoineNet > 0 ? Math.min((patrimoineNet / goal.amount) * 100, 100) : 0;
  const trajectory = useMemo(() => projectionTrajectory(patrimoineNet, goal.dca, goal.horizon), [patrimoineNet, goal]);
  const finalProjection = trajectory[trajectory.length - 1]?.value || 0;
  const yearToGoal = useMemo(() => trajectory.findIndex(p => p.value >= goal.amount), [trajectory, goal]);

  const monthlyPlan = useMemo(() => computeMonthlyPlan(assets, goal.dca), [assets, goal.dca]);

  return (
    <div className="px-4 pt-3 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between pt-3 pb-3">
        <div><p className="text-zinc-500 text-xs">Bonjour {profile?.name?.split(' ')[0] || ''}</p><p className="text-zinc-300 text-sm font-medium">Patrimoine net</p></div>
        <button onClick={onRefresh} disabled={refreshing} className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 disabled:opacity-50"><RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} /></button>
      </div>

      {/* HERO */}
      <Card className="p-5 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative">
          <p className="text-xs text-zinc-400 uppercase tracking-wider mb-2 font-medium">Valeur nette</p>
          <p className="text-4xl font-medium tracking-tight" style={{ fontFamily: 'Fraunces, serif', fontVariantNumeric: 'tabular-nums' }}>{fmtEUR(patrimoineNet)}</p>
          {totalGain !== 0 && <div className={`inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full text-xs font-bold border ${totalGain > 0 ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/15 border-rose-500/30 text-rose-300'}`}>{totalGain > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{fmtEUR(totalGain, { sign: true })} ({fmtPct(gainPct)})</div>}
          <div className="grid grid-cols-3 gap-2 mt-5 pt-5 border-t border-zinc-800/60">
            <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Actifs</p><p className="text-base font-semibold mt-0.5 font-mono">{fmtEUR(totalActifs)}</p></div>
            <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Dettes</p><p className="text-base font-semibold mt-0.5 font-mono text-rose-400">{totalDettes > 0 ? fmtEUR(-totalDettes) : '—'}</p></div>
            <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Lignes</p><p className="text-base font-semibold mt-0.5">{assets.length}</p></div>
          </div>
        </div>
      </Card>

      {/* OBJECTIF */}
      {goal.amount > 0 && (
        <>
          <SectionTitle subtitle={`${progress.toFixed(0)} %`}>Objectif {fmtEUR(goal.amount)}</SectionTitle>
          <Card className="p-5">
            <div className="h-2.5 bg-zinc-800 rounded-full overflow-hidden mb-3"><div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} /></div>
            <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Projection {goal.horizon} ans · 7,5 %/an + {fmtEUR(goal.dca)}/mois</span><span className={`font-bold font-mono ${finalProjection >= goal.amount ? 'text-emerald-400' : 'text-amber-400'}`}>→ {fmtEUR(finalProjection)}</span></div>
            {yearToGoal >= 0 && yearToGoal < goal.horizon && <p className="text-[10px] text-emerald-400 mt-2">Objectif atteint à ~{yearToGoal} ans</p>}
          </Card>
        </>
      )}

      {/* PLAN DU MOIS (★ action principale) */}
      {monthlyPlan.length > 0 && (<>
        <SectionTitle subtitle={`${fmtEUR(goal.dca)} / mois`}>Plan du mois</SectionTitle>
        <Card className="p-5 relative overflow-hidden border-emerald-500/30" style={{ background: 'linear-gradient(140deg, rgba(16,185,129,.10), rgba(24,24,27,.5))' }}>
          <div className="absolute top-4 right-4"><Tag color="emerald" size="xs">AGIR</Tag></div>
          <p className="text-base font-medium mb-1" style={{ fontFamily: 'Fraunces, serif' }}>Où mettre tes {fmtEUR(goal.dca)} ce mois-ci</p>
          <p className="text-xs text-zinc-500 mb-4">Réorientation vers la cible défensive (sans vendre l'existant)</p>
          <div className="space-y-2">
            {monthlyPlan.map((p, i) => (
              <div key={i} className="flex items-center gap-3 py-1.5">
                <span className="text-base">{p.emoji}</span>
                <div className="flex-1 flex items-center gap-2 min-w-0">
                  <span className={`text-sm font-semibold truncate ${p.amount === 0 ? 'text-zinc-500' : ''}`}>{p.name}</span>
                  {p.tag && <Tag color={p.tagColor} size="xs">{p.tag}</Tag>}
                </div>
                <div className="h-1.5 w-16 bg-zinc-800/60 rounded-full overflow-hidden shrink-0"><div className="h-full rounded-full" style={{ width: `${(p.amount / goal.dca) * 100}%`, background: p.amount === 0 ? '#52525b' : '#10b981' }} /></div>
                <span className={`text-sm font-bold font-mono w-16 text-right ${p.amount === 0 ? 'text-zinc-600' : ''}`}>{p.amount} €</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-dashed border-zinc-700/50"><span className="text-xs text-zinc-500">Total mensuel</span><span className="text-sm font-bold font-mono">{monthlyPlan.reduce((s, p) => s + p.amount, 0)} €</span></div>
        </Card>
      </>)}

      {/* TRAJECTOIRE */}
      <SectionTitle subtitle="10 ans · 7,5 %/an">Trajectoire</SectionTitle>
      <Card className="p-4">
        <div className="flex items-baseline justify-between mb-2 px-1"><p className="text-2xl font-medium" style={{ fontFamily: 'Fraunces, serif' }}>{fmtEUR(finalProjection)}</p>{yearToGoal >= 0 && yearToGoal < goal.horizon && <p className="text-[10px] text-zinc-500 uppercase tracking-wider">100 k à ~{yearToGoal} ans</p>}</div>
        <div className="h-44 -mx-1">
          <ResponsiveContainer>
            <AreaChart data={trajectory} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.35} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
              <XAxis dataKey="year" tick={{ fill: '#52525b', fontSize: 10, fontFamily: 'JetBrains Mono' }} tickFormatter={(y) => y === 0 ? '0' : `an ${y}`} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#52525b', fontSize: 10, fontFamily: 'JetBrains Mono' }} tickFormatter={(v) => v === 0 ? '0' : `${(v / 1000).toFixed(0)}k`} axisLine={false} tickLine={false} width={36} />
              <ReferenceLine y={goal.amount} stroke="#e0b54a" strokeDasharray="5 4" />
              <Area type="monotone" dataKey="invested" stroke="#6aa9d8" strokeWidth={1.5} strokeDasharray="3 3" fill="none" />
              <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2.5} fill="url(#g1)" />
              <RTooltip contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 12, fontSize: 11 }} labelFormatter={(y) => `Année ${y}`} formatter={(v) => fmtEUR(v)} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4 justify-center pt-2 text-[10px] text-zinc-500 flex-wrap">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" />Valeur projetée</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sky-400" />Capital versé</span>
          <span className="flex items-center gap-1.5"><span className="w-3 border-t-2 border-dashed border-amber-400" />Objectif</span>
        </div>
      </Card>
    </div>
  );
}

// =====================================================================
// SCREEN : PATRIMOINE
// =====================================================================

function Patrimoine({ assets, onAddAsset, onEditAsset }) {
  const [tab, setTab] = useState('actifs');
  const [filter, setFilter] = useState('all');
  const filtered = useMemo(() => assets.filter(a => tab === 'actifs' ? !ASSET_TYPES[a.type]?.isLiability : ASSET_TYPES[a.type]?.isLiability), [assets, tab]);
  const grouped = useMemo(() => { const items = filter === 'all' ? filtered : filtered.filter(a => a.type === filter); const g = {}; for (const a of items) { g[a.type] = g[a.type] || []; g[a.type].push(a); } return g; }, [filtered, filter]);
  const actifsTotal = assets.filter(a => !ASSET_TYPES[a.type]?.isLiability).reduce((s, a) => s + valueOfAsset(a), 0);
  const passifsTotal = Math.abs(assets.filter(a => ASSET_TYPES[a.type]?.isLiability).reduce((s, a) => s + valueOfAsset(a), 0));

  return (
    <div className="px-4 pt-3 pb-24">
      <div className="flex items-center justify-between pt-3 pb-3">
        <h1 className="text-2xl font-medium" style={{ fontFamily: 'Fraunces, serif' }}>Patrimoine</h1>
        <Btn icon={Plus} size="sm" onClick={onAddAsset}>Ajouter</Btn>
      </div>

      <div className="grid grid-cols-2 gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl mb-4">
        <button onClick={() => { setTab('actifs'); setFilter('all'); }} className={`py-2.5 rounded-lg text-sm font-semibold transition ${tab === 'actifs' ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400'}`}>Actifs · {fmtEUR(actifsTotal)}</button>
        <button onClick={() => { setTab('passifs'); setFilter('all'); }} className={`py-2.5 rounded-lg text-sm font-semibold transition ${tab === 'passifs' ? 'bg-rose-500 text-zinc-950' : 'text-zinc-400'}`}>Passifs · {fmtEUR(passifsTotal)}</button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4">
        <button onClick={() => setFilter('all')} className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${filter === 'all' ? 'bg-zinc-100 text-zinc-900' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'}`}>Tout ({filtered.length})</button>
        {Object.entries(ASSET_TYPES).filter(([k, t]) => (tab === 'actifs' ? !t.isLiability : t.isLiability) && assets.some(a => a.type === k)).map(([k, t]) => { const c = assets.filter(a => a.type === k).length;
          return <button key={k} onClick={() => setFilter(k)} className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${filter === k ? 'bg-zinc-100 text-zinc-900' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'}`}>{t.short} ({c})</button>;
        })}
      </div>

      {filtered.length === 0 ? (
        <Card className="mt-2"><EmptyState icon={tab === 'actifs' ? Briefcase : Banknote} title={tab === 'actifs' ? 'Aucun actif' : 'Aucune dette'} hint="Ajoute ton premier élément." action={<Btn onClick={onAddAsset} icon={Plus}>Ajouter</Btn>} /></Card>
      ) : (
        <div className="space-y-5 mt-2">{Object.entries(grouped).map(([type, items]) => { const cfg = ASSET_TYPES[type]; const sub = items.reduce((s, a) => s + Math.abs(valueOfAsset(a)), 0);
          return (
            <div key={type}>
              <div className="flex items-center justify-between mb-2 px-1"><div className="flex items-center gap-2"><cfg.icon size={13} style={{ color: cfg.hex }} /><p className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">{cfg.label}</p></div><p className="text-xs font-mono text-zinc-500">{fmtEUR(cfg.isLiability ? -sub : sub)}</p></div>
              <Card>{items.map((a, i) => { const v = valueOfAsset(a); const g = gainOfAsset(a); const d = a.data || {}; const remb = a.type === 'credit' && d.capitalInitial > 0 ? (1 - d.capitalRestant / d.capitalInitial) * 100 : null;
                return (
                  <button key={a.id} onClick={() => onEditAsset(a)} className={`w-full flex items-center gap-3 p-3.5 hover:bg-zinc-800/30 transition text-left ${i < items.length - 1 ? 'border-b border-zinc-800/60' : ''}`}>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{d.name || d.ticker || d.type || cfg.label}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        {type === 'pea' && d.envelope && <Tag size="xs" color={cfg.color}>{d.envelope}</Tag>}
                        {type === 'pea' && d.quantity && <span className="text-[11px] text-zinc-500 font-mono">{d.quantity} × {fmtEUR(d.currentPrice || d.pru, { decimals: 2 })}</span>}
                        {type === 'av' && d.dateOuverture && <span className="text-[11px] text-zinc-500">{yearsBetween(d.dateOuverture).toFixed(0)} ans</span>}
                        {type === 'livret' && d.taux && <span className="text-[11px] text-zinc-500">{d.taux}%</span>}
                        {type === 'credit' && d.mensualite && <span className="text-[11px] text-zinc-500">{fmtEUR(d.mensualite)}/mois · {d.taux}%</span>}
                      </div>
                      {remb != null && <div className="mt-1.5 flex items-center gap-2"><div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden max-w-[120px]"><div className="h-full bg-emerald-500" style={{ width: `${remb}%` }} /></div><span className="text-[10px] font-mono text-zinc-500">{remb.toFixed(0)}%</span></div>}
                    </div>
                    <div className="text-right shrink-0"><p className={`text-sm font-bold font-mono ${v < 0 ? 'text-rose-400' : ''}`}>{fmtEUR(v)}</p>{g != null && g !== 0 && <p className={`text-[10px] font-mono ${g > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{fmtEUR(g, { sign: true })}</p>}</div>
                  </button>
                );
              })}</Card>
            </div>
          );
        })}</div>
      )}
    </div>
  );
}

// =====================================================================
// SCREEN : PILOTAGE (3 sous-écrans)
// =====================================================================

const REGION_META = {
  US: { label: 'US large', flag: '🇺🇸', color: '#10b981' },
  Europe: { label: 'Europe', flag: '🇪🇺', color: '#0ea5e9' },
  Emergents: { label: 'Émergents', flag: '🌏', color: '#c878bd' },
  Japon: { label: 'Japon', flag: '🇯🇵', color: '#a98ed8' },
  Autre: { label: 'Autres dév.', flag: '🌐', color: '#71717a' },
  Commodities: { label: 'Commodities', flag: '🛢', color: '#e0b54a' },
  FondsEuros: { label: 'Fonds €', flag: '🛡', color: '#7a8580' },
};

function PilotageScreen({ profile, assets, marketIndicators, onRefreshMarkets, refreshingMarkets }) {
  const [tab, setTab] = useState('allocation');
  return (
    <div className="px-4 pt-3 pb-24">
      <div className="pt-3 pb-3"><h1 className="text-2xl font-medium" style={{ fontFamily: 'Fraunces, serif' }}>Pilotage</h1></div>
      <div className="grid grid-cols-3 gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl mb-4">
        {[{ id: 'allocation', icon: BarChart3, label: 'Allocation' }, { id: 'risques', icon: ShieldAlert, label: 'Risques' }, { id: 'sim', icon: Calculator, label: 'Sim' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 ${tab === t.id ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400'}`}><t.icon size={13} />{t.label}</button>
        ))}
      </div>
      {tab === 'allocation' && <PilotageAllocation profile={profile} assets={assets} />}
      {tab === 'risques' && <PilotageRisques profile={profile} assets={assets} marketIndicators={marketIndicators} onRefreshMarkets={onRefreshMarkets} refreshingMarkets={refreshingMarkets} />}
      {tab === 'sim' && <PilotageSim profile={profile} assets={assets} />}
    </div>
  );
}

function PilotageAllocation({ profile, assets }) {
  const [view, setView] = useState('actuel'); // 'actuel' | 'cible' | 'ecarts'
  const lookthrough = useMemo(() => lookthroughByRegion(assets), [assets]);
  const total = Object.values(lookthrough).reduce((s, v) => s + v, 0);
  const current = useMemo(() => { const c = {}; for (const k of Object.keys(REGION_META)) c[k] = total > 0 ? (lookthrough[k] / total) * 100 : 0; return c; }, [lookthrough, total]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
        {[{ id: 'actuel', label: 'Actuel' }, { id: 'cible', label: 'Cible' }, { id: 'ecarts', label: 'Écarts' }].map(t => (
          <button key={t.id} onClick={() => setView(t.id)} className={`py-2 rounded-lg text-xs font-semibold transition ${view === t.id ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-400'}`}>{t.label}</button>
        ))}
      </div>

      <Card>
        {Object.keys(REGION_META).map((k, i) => { const meta = REGION_META[k]; const cur = current[k]; const tgt = TARGET_REGIONAL[k] || 0; const drift = cur - tgt; const val = lookthrough[k];
          let barWidth = 0, barColor = meta.color, label = '', valDisplay = '';
          if (view === 'actuel') { barWidth = cur; label = `${cur.toFixed(0)} %`; valDisplay = val > 0 ? fmtEUR(val) : ''; }
          else if (view === 'cible') { barWidth = tgt; label = `${tgt} %`; valDisplay = total > 0 ? fmtEUR(total * tgt / 100) : ''; }
          else { barWidth = Math.min(Math.abs(drift) * 4, 100); barColor = drift > 0 ? '#ef4444' : '#0ea5e9'; label = `${drift > 0 ? '+' : ''}${drift.toFixed(0)} pts`; }
          return (
            <div key={k} className={`flex items-center gap-3 px-3.5 py-3 ${i < Object.keys(REGION_META).length - 1 ? 'border-b border-zinc-800/60' : ''}`}>
              <span className="text-base shrink-0">{meta.flag}</span>
              <span className="text-sm font-semibold w-24 shrink-0 truncate">{meta.label}</span>
              <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${barWidth}%`, background: barColor }} /></div>
              <span className={`text-xs font-bold font-mono w-12 text-right ${view === 'ecarts' ? (drift > 0 ? 'text-rose-400' : 'text-sky-400') : ''}`}>{label}</span>
              <span className="text-[10px] font-mono text-zinc-500 w-14 text-right">{valDisplay}</span>
            </div>
          );
        })}
      </Card>

      {view === 'ecarts' && (
        <p className="text-[11px] text-zinc-500 px-2 leading-relaxed"><span className="text-rose-400 font-bold">+</span> sur-pondéré · <span className="text-sky-400 font-bold">−</span> sous-pondéré · à corriger via les versements futurs</p>
      )}

      {/* Insights de dérive */}
      <DriftInsights current={current} />
    </div>
  );
}

function DriftInsights({ current }) {
  const insights = useMemo(() => {
    const list = [];
    Object.keys(REGION_META).forEach(k => {
      const drift = current[k] - (TARGET_REGIONAL[k] || 0);
      if (Math.abs(drift) >= 8) list.push({ region: REGION_META[k].label, drift, severity: Math.abs(drift) >= 15 ? 'high' : 'medium' });
    });
    return list;
  }, [current]);
  if (insights.length === 0) return null;
  return (
    <div>
      <SectionTitle>Dérives détectées</SectionTitle>
      <div className="space-y-2">{insights.map((i, idx) => (
        <Card key={idx} className="p-3.5">
          <div className="flex items-start gap-2.5">
            <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${i.severity === 'high' ? 'bg-rose-500/15 border border-rose-500/30' : 'bg-amber-500/15 border border-amber-500/30'}`}>
              {i.drift > 0 ? <TrendingUp size={14} className={i.severity === 'high' ? 'text-rose-400' : 'text-amber-400'} /> : <TrendingDown size={14} className="text-sky-400" />}
            </div>
            <div className="flex-1"><p className="text-sm font-semibold">{i.region} · {i.drift > 0 ? 'sur-pondéré' : 'sous-pondéré'}</p><p className="text-[11px] text-zinc-500 mt-0.5">Écart de {i.drift > 0 ? '+' : ''}{i.drift.toFixed(0)} pts vs cible</p></div>
          </div>
        </Card>
      ))}</div>
    </div>
  );
}

function PilotageRisques({ profile, assets, marketIndicators, onRefreshMarkets, refreshingMarkets }) {
  const lookthrough = useMemo(() => lookthroughByRegion(assets), [assets]);
  const scores = useMemo(() => computeProtectionScores(lookthrough), [lookthrough]);
  const totalActifs = useMemo(() => assets.filter(a => !ASSET_TYPES[a.type]?.isLiability).reduce((s, a) => s + valueOfAsset(a), 0), [assets]);
  const equityValue = useMemo(() => assets.filter(a => a.type === 'pea' || a.type === 'crypto').reduce((s, a) => s + valueOfAsset(a), 0), [assets]);
  const dca = profile?.goal?.dca || 600;
  const stress = useMemo(() => computeStressScenarios(equityValue, dca), [equityValue, dca]);

  const scoreColor = (v) => v >= 60 ? '#10b981' : v >= 40 ? '#e0b54a' : '#ef4444';

  return (
    <div className="space-y-1">
      {/* Scores de protection */}
      <SectionTitle subtitle="Sur 100">Score de protection</SectionTitle>
      <div className="grid grid-cols-3 gap-2.5">
        <Gauge value={scores.taiwan} label="Choc Taïwan" color={scoreColor(scores.taiwan)} />
        <Gauge value={scores.dollar} label="Baisse $" color={scoreColor(scores.dollar)} />
        <Gauge value={scores.rates} label="Hausse taux €" color={scoreColor(scores.rates)} />
      </div>
      <p className="text-[10px] text-zinc-500 px-2 mt-2 leading-relaxed">Calculé en transparence sur ton allocation actuelle. Cible &gt; 60. Plus le score est haut, plus tu es protégé.</p>

      {/* Stress scenarios */}
      <SectionTitle subtitle="Portefeuille actions">Si choc</SectionTitle>
      <div className="grid grid-cols-3 gap-2">
        {stress.map((s, i) => { const isRed = s.shock <= -0.45;
          return (
            <Card key={i} className="p-3 text-center">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Choc {(s.shock * 100).toFixed(0)} %</p>
              <p className={`text-base font-bold font-mono mt-1.5 ${isRed ? 'text-rose-400' : 'text-amber-400'}`}>{fmtEUR(-s.loss)}</p>
              <p className="text-[10px] text-zinc-500 mt-1">Récupéré ~{Math.round(s.months / 1)} mois</p>
            </Card>
          );
        })}
      </div>
      <p className="text-[11px] text-zinc-500 px-2 mt-2 leading-relaxed">Hypothèse récupération : DCA continu + rendement moyen 7,5 %. <span className="text-zinc-300 font-semibold">Arrêter le DCA en krach est la pire erreur possible</span>.</p>

      {/* Indicateurs marché */}
      <SectionTitle subtitle={marketIndicators?.ts ? `Maj ${new Date(marketIndicators.ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : 'Valeurs indicatives'}>Indicateurs marché</SectionTitle>
      <button onClick={onRefreshMarkets} disabled={refreshingMarkets} className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5 mb-2 ml-2 disabled:opacity-50">
        <RefreshCw size={11} className={refreshingMarkets ? 'animate-spin' : ''} />Actualiser
      </button>
      <div className="grid grid-cols-2 gap-2">
        <IndicatorCard label="EUR / USD" value={(marketIndicators?.eurusd?.value || 0).toFixed(3)} change={marketIndicators?.eurusd?.change} alert={marketIndicators?.eurusd?.alert} />
        <IndicatorCard label="Or spot" value={`${Math.round(marketIndicators?.gold?.value || 0)} $`} change={marketIndicators?.gold?.change} alert={marketIndicators?.gold?.alert} />
        <IndicatorCard label="Taux BCE" value={`${(marketIndicators?.bce?.value || 0).toFixed(2)} %`} change={marketIndicators?.bce?.change} alert={marketIndicators?.bce?.alert} />
        <IndicatorCard label="VIX" value={(marketIndicators?.vix?.value || 0).toFixed(1)} change={marketIndicators?.vix?.change} alert={marketIndicators?.vix?.alert} />
      </div>

      {/* Règles anti-dispersion */}
      <SectionTitle subtitle="Non négociables">Règles anti-dispersion</SectionTitle>
      <Card>
        {[
          { t: 'Virement permanent · pas de manuel', d: "Le 5 du mois, le DCA part automatiquement. Tu n'arbitres jamais à chaud." },
          { t: 'Une seule revue par mois · 30 min max', d: "Pas de check intra-journalier. Ouvrir l'app tous les jours = dispersion." },
          { t: 'Rebalancement annuel · janvier', d: 'Si une ligne s\'écarte de +5 pts, on réoriente les versements futurs, jamais d\'arbitrage.' },
          { t: 'Zéro stock-picking dans le PEA', d: 'Pas de pari individuel. Les ETF, point. Curiosité boursière = CTO dédié.' },
          { t: 'En krach : on accélère, on ne stoppe pas', d: 'Choc -20 % ? Le DCA continue. Idéalement +100-200 €/mois sur 3 mois.' },
        ].map((r, i, arr) => (
          <div key={i} className={`flex items-start gap-3 p-3.5 ${i < arr.length - 1 ? 'border-b border-zinc-800/60' : ''}`}>
            <div className="w-6 h-6 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</div>
            <div className="flex-1"><p className="text-sm font-bold leading-tight mb-0.5">{r.t}</p><p className="text-[11px] text-zinc-500 leading-relaxed">{r.d}</p></div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function IndicatorCard({ label, value, change, alert }) {
  const positive = (change || 0) > 0;
  return (
    <Card className="p-3">
      <div className="flex items-start justify-between mb-1">
        <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">{label}</p>
        {change != null && <span className={`text-[10px] font-mono font-bold ${positive ? 'text-emerald-400' : change < 0 ? 'text-rose-400' : 'text-zinc-500'}`}>{positive ? '+' : ''}{change.toFixed(1)} %</span>}
      </div>
      <p className="font-mono text-base font-bold">{value}</p>
      {alert && <p className="text-[10px] text-zinc-500 mt-1.5 leading-tight"><span className="text-zinc-400">Seuil</span> : {alert}</p>}
    </Card>
  );
}

function PilotageSim({ profile, assets }) {
  const [sim, setSim] = useState('mensualite');
  return (
    <div>
      <div className="grid grid-cols-2 gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl mb-4">
        <button onClick={() => setSim('mensualite')} className={`py-2 rounded-lg text-xs font-semibold transition ${sim === 'mensualite' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-400'}`}>Mensualité</button>
        <button onClick={() => setSim('capacite')} className={`py-2 rounded-lg text-xs font-semibold transition ${sim === 'capacite' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-400'}`}>Capacité</button>
      </div>
      {sim === 'mensualite' && <SimMensualite />}
      {sim === 'capacite' && <SimCapacite profile={profile} assets={assets} />}
    </div>
  );
}

function SimMensualite() {
  const [capital, setCapital] = useState(250000);
  const [taux, setTaux] = useState(3.5);
  const [duree, setDuree] = useState(20);
  const m = useMemo(() => capital && taux >= 0 && duree ? calcMensualite(capital, taux, duree) : 0, [capital, taux, duree]);
  const total = m * duree * 12;
  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-3">
        <Input label="Capital emprunté" type="number" value={capital} onChange={setCapital} suffix="€" />
        <Input label="Taux annuel" type="number" value={taux} onChange={setTaux} suffix="%" hint="Hors assurance" />
        <Input label="Durée" type="number" value={duree} onChange={setDuree} suffix="ans" />
      </Card>
      <Card className="p-5 border-emerald-500/30" style={{ background: 'linear-gradient(140deg, rgba(16,185,129,.10), rgba(24,24,27,.5))' }}>
        <p className="text-xs text-emerald-400 uppercase tracking-wider font-semibold mb-2">Mensualité</p>
        <p className="text-3xl font-medium" style={{ fontFamily: 'Fraunces, serif' }}>{fmtEUR(m, { decimals: 2 })}<span className="text-base text-zinc-500 ml-1">/mois</span></p>
        <div className="grid grid-cols-2 gap-3 pt-4 mt-4 border-t border-zinc-800/60">
          <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Coût total</p><p className="text-sm font-bold font-mono mt-1">{fmtEUR(total)}</p></div>
          <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Intérêts</p><p className="text-sm font-bold font-mono mt-1 text-amber-400">{fmtEUR(total - capital)}</p></div>
        </div>
      </Card>
    </div>
  );
}

function SimCapacite({ profile, assets }) {
  const [revenu, setRevenu] = useState(profile?.incomeMonthly || 4500);
  const [charges, setCharges] = useState(assets.filter(a => a.type === 'credit').reduce((s, a) => s + (parseFloat(a.data?.mensualite) || 0), 0) || 0);
  const [taux, setTaux] = useState(3.5);
  const [duree, setDuree] = useState(20);
  const [tauxEnd, setTauxEnd] = useState(33);
  const maxMensualite = (revenu * tauxEnd / 100) - charges;
  const capacite = maxMensualite > 0 ? calcCapaciteEmprunt(maxMensualite, taux, duree) : 0;
  const endettActuel = charges > 0 && revenu > 0 ? (charges / revenu) * 100 : 0;
  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-3">
        <Input label="Revenu net mensuel" type="number" value={revenu} onChange={setRevenu} suffix="€" />
        <Input label="Charges crédits actuelles" type="number" value={charges} onChange={setCharges} suffix="€" hint={charges > 0 ? `Pré-rempli (${endettActuel.toFixed(0)}% actuel)` : ''} />
        <div className="grid grid-cols-3 gap-2"><Input label="Taux" type="number" value={taux} onChange={setTaux} suffix="%" /><Input label="Durée" type="number" value={duree} onChange={setDuree} suffix="ans" /><Input label="End. max" type="number" value={tauxEnd} onChange={setTauxEnd} suffix="%" /></div>
      </Card>
      <Card className="p-5 border-emerald-500/30" style={{ background: 'linear-gradient(140deg, rgba(16,185,129,.10), rgba(24,24,27,.5))' }}>
        <p className="text-xs text-emerald-400 uppercase tracking-wider font-semibold mb-2">Capacité d'emprunt</p>
        <p className="text-3xl font-medium" style={{ fontFamily: 'Fraunces, serif' }}>{fmtEUR(capacite)}</p>
        <div className="grid grid-cols-2 gap-3 pt-4 mt-4 border-t border-zinc-800/60">
          <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Mensualité max</p><p className="text-sm font-bold font-mono mt-1">{fmtEUR(maxMensualite)}</p></div>
          <div><p className="text-[10px] text-zinc-500 uppercase tracking-wider">Endett. cible</p><p className="text-sm font-bold font-mono mt-1">{tauxEnd} %</p></div>
        </div>
        {endettActuel > tauxEnd && <p className="text-[11px] text-rose-400 mt-3">⚠ Tu dépasses le seuil avec {endettActuel.toFixed(0)}%.</p>}
      </Card>
    </div>
  );
}

// =====================================================================
// SCREEN : PROFIL
// =====================================================================

function Profil({ profile, onUpdateProfile, onReset }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [showAmounts, setShowAmounts] = useState(true);
  const save = async () => { await onUpdateProfile(draft); setEditing(false); };
  if (!profile) return null;
  const target = RISK_PROFILES.find(p => p.id === profile.riskProfile);
  return (
    <div className="px-4 pt-3 pb-24 space-y-4">
      <div className="pt-3 pb-2"><h1 className="text-2xl font-medium" style={{ fontFamily: 'Fraunces, serif' }}>Profil</h1></div>
      <Card className="p-5">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-zinc-950 font-bold text-xl" style={{ fontFamily: 'Fraunces, serif' }}>{profile.name?.slice(0, 1).toUpperCase()}</div>
          <div className="flex-1"><p className="text-base font-semibold">{profile.name}</p><p className="text-xs text-zinc-500">{profile.profession || 'Non renseigné'}</p></div>
          {!editing && <button onClick={() => { setDraft(profile); setEditing(true); }} className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400"><Edit2 size={14} /></button>}
        </div>
        {!editing ? (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-zinc-800/60"><span className="text-zinc-500">Âge</span><span className="font-semibold">{profile.age} ans</span></div>
            <div className="flex justify-between py-2 border-b border-zinc-800/60"><span className="text-zinc-500">Revenu mensuel</span><span className="font-semibold font-mono">{showAmounts ? fmtEUR(profile.incomeMonthly) : '••••'}</span></div>
            <div className="flex justify-between py-2 border-b border-zinc-800/60"><span className="text-zinc-500">Profil</span>{target && <Tag color={target.color}>{target.label}</Tag>}</div>
            <div className="flex justify-between py-2 border-b border-zinc-800/60"><span className="text-zinc-500">Objectif</span><span className="font-semibold font-mono">{fmtEUR(profile.goal?.amount)}</span></div>
            <div className="flex justify-between py-2 border-b border-zinc-800/60"><span className="text-zinc-500">Horizon</span><span className="font-semibold">{profile.goal?.horizon} ans</span></div>
            <div className="flex justify-between py-2"><span className="text-zinc-500">DCA</span><span className="font-semibold font-mono">{showAmounts ? fmtEUR(profile.goal?.dca) : '••••'}</span></div>
          </div>
        ) : (
          <div className="space-y-3">
            <Input label="Nom" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} />
            <div className="grid grid-cols-2 gap-3"><Input label="Âge" type="number" value={draft.age} onChange={(v) => setDraft({ ...draft, age: v })} suffix="ans" /><Input label="Revenu" type="number" value={draft.incomeMonthly} onChange={(v) => setDraft({ ...draft, incomeMonthly: v })} suffix="€" /></div>
            <Input label="Profession" value={draft.profession} onChange={(v) => setDraft({ ...draft, profession: v })} />
            <Select label="Profil risque" value={draft.riskProfile} onChange={(v) => setDraft({ ...draft, riskProfile: v })} options={RISK_PROFILES.map(p => ({ value: p.id, label: p.label }))} />
            <div className="grid grid-cols-3 gap-2 pt-2"><Input label="Objectif" type="number" value={draft.goal?.amount} onChange={(v) => setDraft({ ...draft, goal: { ...draft.goal, amount: v } })} /><Input label="Horizon" type="number" value={draft.goal?.horizon} onChange={(v) => setDraft({ ...draft, goal: { ...draft.goal, horizon: v } })} /><Input label="DCA" type="number" value={draft.goal?.dca} onChange={(v) => setDraft({ ...draft, goal: { ...draft.goal, dca: v } })} /></div>
            <div className="flex gap-2 pt-3"><Btn variant="ghost" onClick={() => setEditing(false)} className="flex-1">Annuler</Btn><Btn onClick={save} icon={Check} className="flex-1">Enregistrer</Btn></div>
          </div>
        )}
      </Card>
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">{showAmounts ? <Eye size={16} className="text-zinc-400" /> : <EyeOff size={16} className="text-zinc-400" />}<div><p className="text-sm font-semibold">Masquer les montants</p><p className="text-[11px] text-zinc-500">Mode discret</p></div></div>
          <button onClick={() => setShowAmounts(!showAmounts)} className={`w-11 h-6 rounded-full relative ${showAmounts ? 'bg-zinc-800' : 'bg-emerald-500'}`}><div className={`absolute top-0.5 w-5 h-5 rounded-full bg-zinc-100 transition-all ${showAmounts ? 'left-0.5' : 'left-[22px]'}`} /></button>
        </div>
      </Card>
      <Card className="p-4"><p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3">Zone sensible</p><Btn variant="danger" onClick={onReset} icon={Trash2} className="w-full">Réinitialiser toutes les données</Btn></Card>
      <p className="text-center text-[10px] text-zinc-600 mt-6">Patrimoine v3 · données locales · pas de conseil en investissement</p>
    </div>
  );
}

// =====================================================================
// BOTTOM NAV
// =====================================================================

function BottomNav({ current, onChange, onAdd }) {
  const tabs = [
    { id: 'dashboard', label: 'Accueil', icon: LayoutDashboard },
    { id: 'patrimoine', label: 'Actifs', icon: Briefcase },
    { id: 'pilotage', label: 'Pilotage', icon: Compass },
    { id: 'profil', label: 'Profil', icon: User },
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="max-w-md mx-auto relative">
        <button onClick={onAdd} className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center shadow-xl shadow-emerald-500/25 active:scale-95 transition"><Plus size={22} strokeWidth={2.5} /></button>
        <div className="bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800/80 px-2 py-2 pb-3">
          <div className="grid grid-cols-4 gap-1">{tabs.map((t, i) => (
            <button key={t.id} onClick={() => onChange(t.id)} className={`flex flex-col items-center gap-1 py-2 rounded-xl transition ${current === t.id ? 'text-emerald-400' : 'text-zinc-500'} ${i === 1 ? 'mr-6' : ''} ${i === 2 ? 'ml-6' : ''}`}>
              <t.icon size={18} strokeWidth={current === t.id ? 2.4 : 1.8} /><span className="text-[10px] font-semibold uppercase tracking-wide">{t.label}</span>
            </button>
          ))}</div>
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// MAIN APP
// =====================================================================

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState(null);
  const [assets, setAssets] = useState([]);
  const [screen, setScreen] = useState('dashboard');
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [marketIndicators, setMarketIndicators] = useState(DEFAULT_INDICATORS);
  const [refreshingMarkets, setRefreshingMarkets] = useState(false);

  useEffect(() => { (async () => {
    const [p, a, seeded, m] = await Promise.all([storage.get('wealth:profile'), storage.get('wealth:assets'), storage.get('wealth:seedV1'), storage.get('wealth:markets')]);
    if (p) setProfile(p);
    if (Array.isArray(a) && a.length > 0) setAssets(a);
    else if (!seeded) {
      const now = Date.now();
      const seeds = SEED_ASSETS.map(s => ({ ...s, createdAt: now, updatedAt: now, data: { ...s.data, lastPriceUpdate: now } }));
      setAssets(seeds); await storage.set('wealth:assets', seeds); await storage.set('wealth:seedV1', true);
    }
    if (m) setMarketIndicators(m);
    setLoaded(true);
  })(); }, []);

  const saveAssets = useCallback(async (next) => { setAssets(next); await storage.set('wealth:assets', next); }, []);
  const handleSaveAsset = useCallback(async (asset) => {
    const existing = assets.findIndex(a => a.id === asset.id);
    const next = existing >= 0 ? assets.map(a => a.id === asset.id ? asset : a) : [...assets, asset];
    await saveAssets(next); setModal(null); setToast({ msg: existing >= 0 ? 'Actif mis à jour' : 'Actif ajouté', type: 'success' });
  }, [assets, saveAssets]);
  const handleDeleteAsset = useCallback(async (id) => {
    if (!confirm('Supprimer cet actif ?')) return;
    await saveAssets(assets.filter(a => a.id !== id)); setModal(null); setToast({ msg: 'Supprimé', type: 'success' });
  }, [assets, saveAssets]);
  const handleUpdateProfile = useCallback(async (p) => { setProfile(p); await storage.set('wealth:profile', p); setToast({ msg: 'Profil mis à jour', type: 'success' }); }, []);
  const handleReset = useCallback(async () => {
    if (!confirm('Tout effacer ?')) return;
    await Promise.all([storage.delete('wealth:profile'), storage.delete('wealth:assets'), storage.delete('wealth:seedV1'), storage.delete('wealth:markets')]);
    setProfile(null); setAssets([]); setMarketIndicators(DEFAULT_INDICATORS); setToast({ msg: 'Données effacées', type: 'info' });
  }, []);
  const handleRefreshPrices = useCallback(async () => {
    const peaAssets = assets.filter(a => a.type === 'pea' && a.data?.ticker);
    if (peaAssets.length === 0) { setToast({ msg: 'Aucun ticker à actualiser', type: 'info' }); return; }
    setRefreshing(true); let updated = 0; const next = [...assets];
    for (const a of peaAssets) { const r = await fetchPrice(a.data.ticker); if (r) { const idx = next.findIndex(x => x.id === a.id); next[idx] = { ...a, data: { ...a.data, currentPrice: r.price, lastPriceUpdate: r.ts }, updatedAt: Date.now() }; updated++; } }
    await saveAssets(next); setRefreshing(false); setToast({ msg: updated > 0 ? `${updated} prix actualisés` : 'Aucun prix récupéré', type: updated > 0 ? 'success' : 'error' });
  }, [assets, saveAssets]);
  const handleRefreshMarkets = useCallback(async () => {
    setRefreshingMarkets(true);
    const m = await fetchMarketIndicators();
    setMarketIndicators(m); await storage.set('wealth:markets', m);
    setRefreshingMarkets(false); setToast({ msg: 'Indicateurs actualisés', type: 'success' });
  }, []);

  if (!loaded) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="w-8 h-8 border-2 border-zinc-700 border-t-emerald-500 rounded-full animate-spin" /></div>;
  if (!profile) return <Onboarding onDone={setProfile} />;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif' }}>
      <div className="max-w-md mx-auto">
        {screen === 'dashboard' && <Dashboard profile={profile} assets={assets} onAddAsset={() => setModal({ mode: 'add' })} onNavigate={setScreen} refreshing={refreshing} onRefresh={handleRefreshPrices} />}
        {screen === 'patrimoine' && <Patrimoine assets={assets} onAddAsset={() => setModal({ mode: 'add' })} onEditAsset={(a) => setModal({ mode: 'edit', asset: a })} />}
        {screen === 'pilotage' && <PilotageScreen profile={profile} assets={assets} marketIndicators={marketIndicators} onRefreshMarkets={handleRefreshMarkets} refreshingMarkets={refreshingMarkets} />}
        {screen === 'profil' && <Profil profile={profile} onUpdateProfile={handleUpdateProfile} onReset={handleReset} />}
      </div>
      <BottomNav current={screen} onChange={setScreen} onAdd={() => setModal({ mode: 'add' })} />
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Modifier un actif' : 'Ajouter un actif'}>
        {modal && <AssetForm initial={modal.mode === 'edit' ? modal.asset : null} onSave={handleSaveAsset} onCancel={() => setModal(null)} onDelete={handleDeleteAsset} />}
      </Modal>
      {toast && <Toast {...toast} onDone={() => setToast(null)} />}
    </div>
  );
}
