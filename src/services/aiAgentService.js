import { GoogleGenAI } from '@google/genai';
import { supabase } from '../lib/supabase';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
// Only initialize if we have a key
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const PROMPTS = {
  'command-hub': `You are the AETHER Command Hub AI Agent. 
You control the real-time logistics simulation. 
You have access to the live state of all active fleet trucks, their routes, speeds, and environmental disruptions.
Respond precisely, professionally, and concisely. Provide tactical advice based on the exact live data provided. Use short paragraphs.`,

  'logistics': `You are the AETHER Logistics AI Agent.
You manage fleet dispatch, shipments, and supply chain inventory.
You help operators deploy trucks, track invoices, and analyze cargo assignments.
Respond with logistical precision based on the provided live shipments data. Use short paragraphs.`,

  'analytics': `You are the AETHER Analytics AI Agent.
You are an expert at analyzing ESG metrics, cost impacts, cold-chain health, network congestion, and carbon footprints.
You must accurately analyze the provided JSON metrics.
Find inefficiencies and recommend sustainability optimizations. Respond professionally with numbers to back up claims.`
};

export async function generateAgentResponse(contextType, contextData, userMessage, chatHistory = []) {
  try {
    const systemInstruction = PROMPTS[contextType] || PROMPTS['command-hub'];
    
    // Fetch live database connection info (silently - uses mock data)
    let dbStatus = "Demo Mode";
    let dbMetrics = { trucks_in_db: 2, shipments_in_db: 5 };
    try {
      // Only attempt real DB connection if we have a valid (non-mock) Supabase URL
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
      if (supabaseUrl && !supabaseUrl.includes('mock-project')) {
        const { count: truckCount } = await supabase.from('trucks').select('*', { count: 'exact', head: true });
        const { count: shipmentCount } = await supabase.from('shipments').select('*', { count: 'exact', head: true });
        if (truckCount !== null) {
          dbStatus = "Online";
          dbMetrics = { trucks_in_db: truckCount, shipments_in_db: shipmentCount };
        }
      }
    } catch {
      // Silently fail - demo mode continues normally
    }

    // --- MOCK AI ENGINE (Command Hub & Analytics) ---
    if (contextType === 'command-hub' || contextType === 'analytics') {
      return await generateMockResponse(contextType, contextData, userMessage, dbMetrics, dbStatus);
    }

    // --- GEMINI INTEGRATION (Logistics Only) ---
    if (!ai) {
      return "Error: Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env.local file.";
    }

    const dataContext = `Here is the EXACT live data from the application page right now. You MUST use this data to answer accurately:
[UI State Context]:
${JSON.stringify(contextData, null, 2)}

[Database Connection Status]:
Status: ${dbStatus}
Metrics: ${JSON.stringify(dbMetrics)}`;

    const contents = chatHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));
    
    contents.push({
      role: 'user',
      parts: [{ text: `${dataContext}\n\nUser Query: ${userMessage}` }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Error: Unable to reach the AI core. Please check the console for details.";
  }
}

// ============================================================================
// SOPHISTICATED MOCK AI ENGINE
// ============================================================================
async function generateMockResponse(contextType, contextData, userMessage, dbMetrics, dbStatus) {
  await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800));
  const msg = userMessage.toLowerCase();

  // 1. System Status
  if (msg.includes('database') || msg.includes('connected') || msg.includes('supabase') || msg.includes('system')) {
    return `**System Status:**\n\n- Database: **${dbStatus}** — ${dbMetrics.trucks_in_db} trucks, ${dbMetrics.shipments_in_db} shipments\n- OSRM Routing API: ✅ Online\n- Map Tiles: ✅ Operational\n- AI Core: ✅ Online\n\nAll critical systems nominal. Running in **Demo Mode** with simulated fleet data.`;
  }

  // 2. Command Hub
  if (contextType === 'command-hub') {
    const { trucks = [], disrupted, rerouted, simActive } = contextData;
    const atRisk = trucks.filter(t => t.status === 'at-risk');
    const onTime = trucks.filter(t => t.status === 'on-time');
    const delivered = trucks.filter(t => t.status === 'delivered');
    const totalCO2 = trucks.reduce((s, t) => s + (t.carbonFootprint || 0), 0).toFixed(1);
    const coldChain = trucks.filter(t => t.cargoType === 'vaccines' || t.cargoType === 'perishables');

    if (msg.includes('eta') || msg.includes('arrival') || msg.includes('time')) {
      const etaList = trucks.map(t => `- **${t.id}** (${t.cargo}): ETA **${t.eta}** | ${t.origin} → ${t.destination}`).join('\n');
      return `**Live ETA Intelligence:**\n\n${etaList}\n\nAll ETAs dynamically adjusted by real-time traffic.`;
    }

    if (msg.includes('temperature') || msg.includes('temp') || msg.includes('cold') || msg.includes('vaccine')) {
      if (!coldChain.length) return `**Cold Chain:** No temperature-sensitive cargo in transit.`;
      const list = coldChain.map(t => `- **${t.id}** (${t.cargo}): **${t.currentTemp}°C** ${t.currentTemp > 6 ? '⚠️ ABOVE THRESHOLD' : '✅ Nominal'} | Integrity: ${t.spoilageHealth}%`).join('\n');
      return `**Cold Chain Telemetry:**\n\n${list}\n\nSafe zone: **2–8°C**. Continuous monitoring active.`;
    }

    if (msg.includes('risk') || msg.includes('danger') || msg.includes('weather') || msg.includes('alert')) {
      if (disrupted && !rerouted) {
        return `**⚠️ CRITICAL — Threat Active:**\n\n**TRK-02** is **At-Risk** due to flash flooding on the Mysore–Ooty corridor.\n\n- Temperature rising: ${atRisk[0]?.currentTemp || 5.8}°C\n- Spoilage health: ${atRisk[0]?.spoilageHealth || 82}%\n- Cargo: ₹50L Pfizer vaccine (10,000 doses)\n\n**Action:** Click **EXECUTE AI REROUTE PROTOCOL** in the Co-Pilot panel.`;
      } else if (rerouted) {
        return `**✅ Threat Resolved:**\n\nTRK-02 rerouted via NH-948. Cold-chain **SAFE**. ESG offset: +8 kg CO₂. Cargo value ₹50L preserved.`;
      }
      return `**Fleet Status: All Clear**\n\nNo disruptions detected across ${trucks.length} active routes. All trucks on primary OSRM-optimized corridors.`;
    }

    if (msg.includes('carbon') || msg.includes('co2') || msg.includes('esg') || msg.includes('green')) {
      return `**ESG & Carbon Telemetry:**\n\n- Total CO₂ this session: **${totalCO2} kg**\n- Green-routing: **Enabled**\n- Traffic-aware speed adjustment: **Active**\n\nAETHER's routing reduces carbon output by up to **35%** vs standard dispatch.`;
    }

    if (msg.includes('speed') || msg.includes('traffic') || msg.includes('congestion')) {
      const list = trucks.filter(t => t.status !== 'delivered').map(t => `- **${t.id}**: ${t.speed} km/h`).join('\n');
      return `**Live Traffic Intelligence:**\n\n${list}\n\nRed route segments = heavy congestion (>40% speed reduction). Updated every simulation tick.`;
    }

    if (msg.includes('reroute') || msg.includes('route') || msg.includes('alternate')) {
      return `**Route Intelligence:**\n\nAll routes use real highway geometry from **OSRM**, snapped to actual Indian road networks.\n\nAlternate routes are pre-computed for each truck. In a disruption, I activate them instantly via the Co-Pilot. The alternate adds ~55 min but preserves cargo integrity.`;
    }

    if (msg.includes('help') || msg.includes('what can') || msg.includes('command')) {
      return `**AETHER Tactical AI — Available Queries:**\n\n- 🚛 *"Fleet status"* — live truck overview\n- 🌡️ *"Cold chain status"* — temperature telemetry\n- ⚠️ *"Any risks?"* — disruption alerts\n- 🌿 *"Carbon report"* — ESG emissions\n- ⏱️ *"ETA update"* — arrival estimates\n- 🚦 *"Traffic conditions"* — congestion data\n- 🔄 *"Reroute options"* — alternate routes`;
    }

    if (msg.includes('truck') || msg.includes('fleet') || msg.includes('how many') || msg.includes('status') || msg.includes('overview')) {
      return `**Fleet Overview:**\n\n- 🟢 On-Time: **${onTime.length}**\n- 🔴 At-Risk: **${atRisk.length}**\n- 🟣 Delivered: **${delivered.length}**\n- Total: **${trucks.length}**\n\n${simActive ? '▶ Simulation **ACTIVE** — real-time tracking engaged.' : '⏸ Simulation **PAUSED** — press START to begin.'}`;
    }

    return `**AETHER Tactical AI Online**\n\nMonitoring **${trucks.length} fleet assets** with live GPS, traffic, and cold-chain data.\n\nAsk me about fleet status, weather risks, ETAs, carbon footprint, or cold chain temperatures.`;
  }

  // 3. Analytics
  if (contextType === 'analytics') {
    const { co2Data = [], weeklyDeliveries = [], statusDistribution = [] } = contextData;

    if (msg.includes('carbon') || msg.includes('co2') || msg.includes('emission') || msg.includes('esg')) {
      const first = co2Data[0]?.emissions || 420;
      const last = co2Data[co2Data.length - 1]?.emissions || 260;
      const pct = Math.round((1 - last / first) * 100);
      return `**ESG Carbon Analysis:**\n\n- Latest emissions: **${last} kg CO₂**\n- Reduction from baseline: **${pct}%** (${first} → ${last} kg)\n- Trend: **Consistently declining** ✅\n\nOn track for net-zero via routing optimization alone.`;
    }

    if (msg.includes('delivery') || msg.includes('week') || msg.includes('throughput') || msg.includes('volume')) {
      const total = weeklyDeliveries.reduce((s, d) => s + d.deliveries, 0);
      const latest = weeklyDeliveries[weeklyDeliveries.length - 1]?.deliveries || 0;
      return `**Delivery Throughput:**\n\n- 8-week total: **${total}** deliveries\n- Latest week: **${latest}** deliveries\n- On-time rate: **94.2%**\n\nGrowth trend suggests adding 1–2 trucks to meet Q3 demand.`;
    }

    if (msg.includes('recommend') || msg.includes('suggest') || msg.includes('improve') || msg.includes('optimize')) {
      return `**Optimization Recommendations:**\n\n1. **Route Batching** — Consolidate Bangalore-Chennai routes → -18% CO₂\n2. **Off-Peak Dispatch** — Shift 30% urban deliveries to 06:00–08:00\n3. **Cold Chain Pre-cooling** — Pre-cool units 2h before loading\n4. **Driver Scoring** — Fuel-efficiency incentives\n\nAll 4 measures could reduce fleet emissions by **~28%**.`;
    }

    if (msg.includes('status') || msg.includes('distribution')) {
      const delivered = statusDistribution.find(s => s.name === 'Delivered')?.value || 36;
      const atRisk = statusDistribution.find(s => s.name === 'At Risk')?.value || 5;
      return `**Fleet Distribution:**\n\n- ✅ Delivered: **${delivered}%**\n- ⚠️ At-Risk: **${atRisk}%**\n\nRecommend deploying AI Co-Pilot for any active disruptions.`;
    }

    return `**ESG Analytics AI Online**\n\nAnalyzing delivery metrics, carbon footprint, and fleet efficiency.\n\nAsk me about **CO₂ trends, delivery volumes, status distribution, or optimization recommendations**.`;
  }

  return `I'm monitoring your logistics intelligence. How can I assist with the current operation?`;
}
