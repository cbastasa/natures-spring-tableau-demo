/* Nature's Spring – governed demo data.
   Source: "Nature's Spring – Governed Sales & Supply" certified data source (mock data for demo purposes),
   transcribed from the Tableau dashboards: Executive Overview, Channel Performance, Plant and Supply. */
window.NS = {
  months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  revenueByMonth: [335, 350, 420, 472, 467, 392, 371, 352, 337, 347, 402, 431], // ₱M
  fillRate: [96.6, 96.8, 96.7, 96.9, 96.7, 96.9, 96.9, 94.7, 93.2, 91.9, 96.8, 96.6], // %
  fillTarget: 95,
  kpis: {
    revenue: { label: 'Revenue (FY 2025)', value: '₱4,673.9M', delta: '+7.2%', trend: 'up', status: 'Improving' },
    volume: { label: 'Volume – Sell-out (FY 2025)', value: '208.4M L', delta: '+6.9%', trend: 'up', status: 'Improving' },
    sellThrough: { label: 'Sell-through % (FY 2025)', value: '93.6%', delta: '-0.2 pts', trend: 'down', status: 'Declining' }
  },
  channels: [ // sell-in / sell-out (M L)
    { name: 'Sari-Sari Store', sellIn: 66.3, sellOut: 63.9 },
    { name: 'Supermarket', sellIn: 49.8, sellOut: 44.7 },
    { name: 'Home Refill (5-Gal)', sellIn: 44.8, sellOut: 43.8 },
    { name: 'Convenience Store', sellIn: 26.5, sellOut: 24.8 },
    { name: 'HoReCa', sellIn: 22.1, sellOut: 19.8 },
    { name: 'Online', sellIn: 13.1, sellOut: 11.4 }
  ],
  distributors: [ // revenue ₱M, sell-in M L, sell-through %, volume M L
    { name: 'SouthGate Beverage Co.', island: 'Luzon', revenue: 1396.5, sellIn: 60.43, st: 94.1, vol: 56.83 },
    { name: 'VisMin Waters Inc.', island: 'Mindanao', revenue: 979.1, sellIn: 44.38, st: 93.7, vol: 41.60 },
    { name: 'Metro Aqua Distributors', island: 'Luzon', revenue: 771.0, sellIn: 38.23, st: 92.6, vol: 35.39 },
    { name: 'Mindanao Fresh Distribution', island: 'Mindanao', revenue: 608.9, sellIn: 30.86, st: 93.4, vol: 28.84 },
    { name: 'Central Visayas Supply', island: 'Visayas', revenue: 554.4, sellIn: 26.78, st: 93.2, vol: 24.97 },
    { name: 'North Luzon Trading', island: 'Luzon', revenue: 363.9, sellIn: 21.96, st: 94.5, vol: 20.76 }
  ],
  depots: [ // st = sell-through %, rev = ₱M (illustrative split of FY revenue)
    { name: 'Quezon City Depot', island: 'Luzon', st: 93.7, rev: 620, lat: 14.68, lon: 121.04 },
    { name: 'Makati Depot', island: 'Luzon', st: 93.4, rev: 560, lat: 14.55, lon: 121.02 },
    { name: 'Caloocan Depot', island: 'Luzon', st: 93.5, rev: 480, lat: 14.65, lon: 120.97 },
    { name: 'San Fernando Depot', island: 'Luzon', st: 93.5, rev: 420, lat: 15.03, lon: 120.69 },
    { name: 'Baguio Depot', island: 'Luzon', st: 93.5, rev: 320, lat: 16.41, lon: 120.60 },
    { name: 'Cebu North Depot', island: 'Visayas', st: 93.4, rev: 330, lat: 10.40, lon: 123.95 },
    { name: 'Cebu South Depot', island: 'Visayas', st: 93.4, rev: 300, lat: 10.25, lon: 123.82 },
    { name: 'Iloilo Depot', island: 'Visayas', st: 93.4, rev: 210, lat: 10.72, lon: 122.56 },
    { name: 'Bacolod Depot', island: 'Visayas', st: 93.4, rev: 200, lat: 10.68, lon: 122.95 },
    { name: 'Tacloban Depot', island: 'Visayas', st: 93.4, rev: 160, lat: 11.24, lon: 125.00 },
    { name: 'Davao Depot', island: 'Mindanao', st: 93.6, rev: 380, lat: 7.07, lon: 125.61 },
    { name: 'Cagayan de Oro Depot', island: 'Mindanao', st: 93.5, rev: 290, lat: 8.48, lon: 124.65 },
    { name: 'General Santos Depot', island: 'Mindanao', st: 93.9, rev: 230, lat: 6.12, lon: 125.17 },
    { name: 'Zamboanga Depot', island: 'Mindanao', st: 93.9, rev: 174, lat: 6.92, lon: 122.08 }
  ],
  plants: [
    { name: 'Bulacan Plant', island: 'Luzon', output: 95.1, downtime: 1006 },
    { name: 'Laguna Plant', island: 'Luzon', output: 94.0, downtime: 913 },
    { name: 'Davao Plant', island: 'Mindanao', output: 93.0, downtime: 944 },
    { name: 'Cagayan de Oro Plant', island: 'Mindanao', output: 91.4, downtime: 970 },
    { name: 'Cebu Plant', island: 'Visayas', output: 89.9, downtime: 1208 }
  ],
  routes: [ // ₱ per litre
    { name: 'Mandaue Inter-Island', island: 'Visayas', cost: 2.23 },
    { name: 'Talisay Inter-Island', island: 'Visayas', cost: 2.19 },
    { name: 'Tacloban Inter-Island', island: 'Visayas', cost: 2.15 },
    { name: 'Iloilo City Inter-Island', island: 'Visayas', cost: 2.13 },
    { name: 'Bacolod Inter-Island', island: 'Visayas', cost: 2.13 },
    { name: 'Cagayan de Oro Provincial', island: 'Mindanao', cost: 1.65 },
    { name: 'General Santos Provincial', island: 'Mindanao', cost: 1.64 },
    { name: 'Davao City Provincial', island: 'Mindanao', cost: 1.64 },
    { name: 'Zamboanga City Provincial', island: 'Mindanao', cost: 1.64 },
    { name: 'Tacloban Urban', island: 'Visayas', cost: 1.38 },
    { name: 'Mandaue Urban', island: 'Visayas', cost: 1.35 },
    { name: 'Bacolod Urban', island: 'Visayas', cost: 1.35 }
  ],
  /* Governed semantic layer (Tableau Semantics) + business Knowledge */
  metrics: [
    { id: 'revenue', name: 'Revenue', unit: '₱', formula: 'SUM([Net Invoice Amount])', desc: 'Net invoiced revenue after trade discounts and returns, in PHP.', synonyms: ['sales', 'net sales', 'topline'], owner: 'Finance – FP&A', grain: 'Month · Depot · Distributor · Channel', certified: true },
    { id: 'sellout', name: 'Volume – Sell-out', unit: 'L', formula: 'SUM([Litres Sold to Outlet])', desc: 'Litres sold from distributors to outlets (sari-sari, supermarket, HoReCa…).', synonyms: ['sell-out', 'offtake', 'volume'], owner: 'Commercial Excellence', grain: 'Month · Depot · Channel', certified: true },
    { id: 'st', name: 'Sell-through %', unit: '%', formula: 'SUM([Sell-out L]) / SUM([Sell-in L])', desc: 'Share of litres shipped to distributors (sell-in) that reached outlets (sell-out). Below 93.5% signals stock building up in the channel.', synonyms: ['ST', 'sell thru', 'channel health'], owner: 'Commercial Excellence', grain: 'Month · Depot · Distributor', certified: true },
    { id: 'fill', name: 'Fill Rate', unit: '%', formula: 'SUM([Cases Delivered]) / SUM([Cases Ordered])', desc: 'Cases delivered ÷ cases ordered. Target 95%. Measured at depot dispatch.', synonyms: ['OTIF-lite', 'service level', 'case fill'], owner: 'Supply Chain', grain: 'Month · Depot · Plant', certified: true, target: '≥ 95%' },
    { id: 'output', name: 'Output vs Plan %', unit: '%', formula: 'SUM([Actual Output L]) / SUM([Planned Output L])', desc: 'Actual production as a share of the approved production plan.', synonyms: ['plan attainment', 'OEE proxy'], owner: 'Manufacturing', grain: 'Month · Plant · Line', certified: true },
    { id: 'downtime', name: 'Downtime Hours', unit: 'h', formula: 'SUM([Unplanned Stop Minutes]) / 60', desc: 'Unplanned line downtime in hours. Excludes scheduled maintenance.', synonyms: ['line stops', 'outage hours'], owner: 'Manufacturing', grain: 'Day · Plant · Line', certified: true },
    { id: 'dcpl', name: 'Delivery Cost per Litre', unit: '₱/L', formula: 'SUM([Freight Cost]) / SUM([Litres Delivered])', desc: 'Freight cost per litre delivered, by route. Inter-island routes include RoRo and port handling.', synonyms: ['freight per litre', 'cost to serve'], owner: 'Logistics', grain: 'Month · Route', certified: true }
  ],
  knowledge: [
    { t: 'Island groups', d: 'Depots and plants roll up to Luzon, Visayas and Mindanao. Visayas depots are served mainly by Cebu Plant.' },
    { t: 'Inter-island supply', d: 'When Cebu Plant is short, Visayas depots are replenished from Bulacan/Laguna via RoRo – adding up to ₱0.88/L freight.' },
    { t: 'Seasonality', d: 'Peak demand is hot-dry season (Mar–May). Typhoon season (Aug–Oct) disrupts inter-island shipping.' },
    { t: 'Channel glossary', d: 'Sari-sari = neighbourhood store (largest channel). HoReCa = hotels, restaurants, cafés. Home Refill = 5-gallon jugs.' },
    { t: 'Thresholds', d: 'Fill rate target 95%. Sell-through under 93.5% triggers a distributor stock review.' }
  ]
};
