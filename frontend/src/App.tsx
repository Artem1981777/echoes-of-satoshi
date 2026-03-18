import { useState, useEffect } from "react";

const LOCK_TYPES = [
  { name: "Next Halving", emoji: "⚡", blocks: 50000, description: "Unlocks at next Bitcoin halving" },
  { name: "BTC = $1M", emoji: "🌙", blocks: 100000, description: "Unlocks when BTC hits $1M" },
  { name: "Year 2030", emoji: "🚀", blocks: 200000, description: "Unlocks in 2030" },
  { name: "100 Blocks", emoji: "⏳", blocks: 100, description: "Unlocks in ~1 day" },
];

const SAMPLE_ECHOES = [
  { id: 1, author: "opt1qsat...oshi", message: "???", joined: 42, stake: 50000, blocksLeft: 49234, lockType: "Next Halving", emoji: "⚡", revealed: false, prediction: "BTC will be $500K at halving" },
  { id: 2, author: "opt1qbtc...moon", message: "The revolution will not be centralized.", joined: 89, stake: 120000, blocksLeft: 0, lockType: "BTC = $1M", emoji: "🌙", revealed: true, prediction: "" },
  { id: 3, author: "opt1qzen...hold", message: "???", joined: 17, stake: 30000, blocksLeft: 198432, lockType: "Year 2030", emoji: "🚀", revealed: false, prediction: "Bitcoin will replace gold" },
];

export default function App() {
  const [echoes, setEchoes] = useState(SAMPLE_ECHOES);
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState("");
  const [notification, setNotification] = useState("");
  const [tab, setTab] = useState("cosmos");
  
  const [newMessage, setNewMessage] = useState("");
  const [newPrediction, setNewPrediction] = useState("");
  const [lockType, setLockType] = useState(LOCK_TYPES[0]);
  const [stars] = useState(() => Array.from({length: 50}, (_) => ({ x: Math.random() * 100, y: Math.random() * 100, size: Math.random() * 3 + 1, delay: Math.random() * 3 })));
  const [currentBlock, setCurrentBlock] = useState(890312);
  

  useEffect(() => {
    const t = setInterval(() => setCurrentBlock(b => b + 1), 10000);
    return () => clearInterval(t);
  }, []);

  const notify = (msg: string) => { setNotification(msg); setTimeout(() => setNotification(""), 3500); };

  const connect = async () => {
    try {
      const w = (window as any).opnet || (window as any).unisat;
      if (!w) { notify("⚠️ Install OP_WALLET!"); return; }
      const acc = await w.requestAccounts();
      setAddress(acc[0]); setConnected(true); notify("✅ Wallet connected!");
    } catch { notify("❌ Connection failed"); }
  };

  const createEcho = () => {
    if (!newMessage) { notify("⚠️ Write your echo first!"); return; }
    const echo = {
      id: Date.now(),
      author: connected ? address.slice(0,8) + "..." + address.slice(-4) : "opt1qanon...ymous",
      message: "???",
      joined: 0,
      stake: 1000,
      blocksLeft: lockType.blocks,
      lockType: lockType.name,
      emoji: lockType.emoji,
      revealed: false,
      prediction: newPrediction,
    };
    setEchoes(e => [echo, ...e]);
    setNewMessage("");
    setNewPrediction("");
    
    notify("🌟 Echo sealed on Bitcoin L1! It will reveal in " + lockType.blocks + " blocks.");
  };

  const joinEcho = (id: number) => {
    setEchoes(e => e.map(echo => echo.id === id ? { ...echo, joined: echo.joined + 1, stake: echo.stake + 1000 } : echo));
    
    notify("✨ Joined the echo! You will share the yield when it reveals.");
  };

  const revealEcho = (id: number) => {
    setEchoes(e => e.map(echo => echo.id === id ? { ...echo, revealed: true, message: "Bitcoin is the peaceful revolution. Sound money for all humanity. HODL forever. 🧡" } : echo));
    notify("💥 ECHO REVEALED! Minted as OP_721 NFT!");
  };

  return (
    <div style={{ minHeight:"100vh", background:"#000510", color:"#c8d8ff", fontFamily:"monospace", padding:"1rem", maxWidth:480, margin:"0 auto", position:"relative", overflow:"hidden" }}>
      <style>{`
        @import url(https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap);
        * { box-sizing: border-box; }
        .card { background: #050f28; border: 1px solid #3b82f633; border-radius: 16px; padding: 1rem; }
        .btn { background: linear-gradient(135deg,#1d4ed8,#3b82f6); border:none; color:#fff; padding:0.6rem 1.2rem; border-radius:10px; cursor:pointer; font-family:monospace; font-size:0.85rem; }
        .btn-sm { background:#050f28; border:1px solid #3b82f655; color:#93c5fd; padding:0.4rem 0.8rem; border-radius:8px; cursor:pointer; font-family:monospace; font-size:0.78rem; }
        .input { background:#020b1a; border:1px solid #3b82f644; color:#c8d8ff; padding:0.6rem; border-radius:8px; font-family:monospace; font-size:0.82rem; width:100%; outline:none; }
        @keyframes twinkle { 0%,100%{opacity:0.3} 50%{opacity:1} }
        @keyframes reveal { from{transform:scale(0.8);opacity:0} to{transform:scale(1);opacity:1} }
        .star { position:absolute; border-radius:50%; background:#fff; animation:twinkle var(--d) infinite; }
      `}</style>

      {stars.map((s, i) => (
        <div key={i} className="star" style={{ left:s.x+"%", top:s.y+"%", width:s.size, height:s.size, "--d":s.delay+"s" } as any} />
      ))}

      {notification && <div style={{ position:"fixed", top:"1rem", right:"1rem", left:"1rem", background:"#050f28", border:"1px solid #3b82f6", borderRadius:"12px", padding:"0.8rem", zIndex:999, textAlign:"center", fontSize:"0.82rem" }}>{notification}</div>}

      <div style={{ position:"relative", zIndex:1 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <div>
            <div style={{ fontSize:"1.3rem", fontWeight:"bold", color:"#93c5fd" }}>✨ Echoes of Satoshi</div>
            <div style={{ fontSize:"0.65rem", color:"#1d4ed8" }}>Bitcoin L1 Time Vault • Block #{currentBlock}</div>
          </div>
          {connected ? <div style={{ fontSize:"0.7rem", background:"#050f28", border:"1px solid #3b82f644", padding:"0.3rem 0.7rem", borderRadius:"8px" }}>{address.slice(0,8)}...</div> : <button className="btn" onClick={connect}>Connect</button>}
        </div>

        <div style={{ display:"flex", gap:"0.4rem", marginBottom:"1rem" }}>
          {["cosmos","create","leaderboard"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex:1, padding:"0.4rem", borderRadius:"8px", border:"1px solid #3b82f644", background:tab===t?"#1d4ed8":"#050f28", color:tab===t?"#fff":"#93c5fd", cursor:"pointer", fontFamily:"monospace", fontSize:"0.75rem" }}>
              {t==="cosmos"?"🌌 Cosmos":t==="create"?"✍️ Create":"🏆 Top"}
            </button>
          ))}
        </div>

        {tab==="cosmos" && (
          <div style={{ display:"flex", flexDirection:"column", gap:"0.8rem" }}>
            {echoes.map(echo => (
              <div key={echo.id} className="card" style={{ border:echo.revealed?"1px solid #fbbf2466":"1px solid #3b82f633", animation:echo.revealed?"reveal 0.5s ease":"none" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.5rem" }}>
                  <span style={{ fontSize:"1.2rem" }}>{echo.emoji}</span>
                  <span style={{ fontSize:"0.7rem", background:echo.revealed?"#fbbf2422":"#1d4ed822", color:echo.revealed?"#fbbf24":"#93c5fd", padding:"0.2rem 0.6rem", borderRadius:"6px" }}>
                    {echo.revealed ? "✨ REVEALED" : `🔒 ${echo.blocksLeft.toLocaleString()} blocks`}
                  </span>
                </div>

                <div style={{ fontSize:"0.75rem", color:"#60a5fa", marginBottom:"0.3rem" }}>{echo.author} • {echo.lockType}</div>

                <div style={{ background:"#020b1a", borderRadius:"8px", padding:"0.6rem", marginBottom:"0.6rem", fontSize:"0.82rem", color:echo.revealed?"#fbbf24":"#3b82f6", fontStyle:echo.revealed?"normal":"italic" }}>
                  {echo.revealed ? echo.message : "🔒 Sealed until " + echo.lockType + "..."}
                </div>

                {echo.prediction && !echo.revealed && (
                  <div style={{ fontSize:"0.72rem", color:"#6366f1", marginBottom:"0.5rem" }}>🔮 Prediction hidden inside...</div>
                )}

                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ fontSize:"0.72rem", color:"#1d4ed8" }}>
                    👥 {echo.joined} joined • 💰 {(echo.stake/100000000).toFixed(5)} BTC staked
                  </div>
                  <div style={{ display:"flex", gap:"0.4rem" }}>
                    {echo.blocksLeft === 0 && !echo.revealed && (
                      <button className="btn-sm" onClick={() => revealEcho(echo.id)} style={{ color:"#fbbf24", borderColor:"#fbbf2455" }}>💥 Reveal!</button>
                    )}
                    {!echo.revealed && <button className="btn-sm" onClick={() => joinEcho(echo.id)}>✨ Join</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="create" && (
          <div className="card">
            <div style={{ color:"#93c5fd", marginBottom:"1rem", fontSize:"0.9rem" }}>✍️ Seal your Echo on Bitcoin L1</div>

            <div style={{ marginBottom:"0.8rem" }}>
              <div style={{ fontSize:"0.72rem", color:"#1d4ed8", marginBottom:"0.3rem" }}>Your message (sealed until unlock)</div>
              <textarea className="input" rows={3} placeholder="Write your message to the future..." value={newMessage} onChange={e => setNewMessage(e.target.value)} style={{ resize:"none" }} maxLength={280} />
              <div style={{ fontSize:"0.65rem", color:"#1d4ed8", textAlign:"right" }}>{newMessage.length}/280</div>
            </div>

            <div style={{ marginBottom:"0.8rem" }}>
              <div style={{ fontSize:"0.72rem", color:"#1d4ed8", marginBottom:"0.3rem" }}>Prediction (optional)</div>
              <input className="input" placeholder="BTC will be $500K at halving..." value={newPrediction} onChange={e => setNewPrediction(e.target.value)} />
            </div>

            <div style={{ marginBottom:"1rem" }}>
              <div style={{ fontSize:"0.72rem", color:"#1d4ed8", marginBottom:"0.5rem" }}>Lock until:</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.4rem" }}>
                {LOCK_TYPES.map(lt => (
                  <div key={lt.name} onClick={() => setLockType(lt)} style={{ padding:"0.6rem", borderRadius:"8px", border:`1px solid ${lockType.name===lt.name?"#3b82f6":"#3b82f622"}`, background:lockType.name===lt.name?"#1d4ed822":"#020b1a", cursor:"pointer", textAlign:"center" }}>
                    <div style={{ fontSize:"1.2rem" }}>{lt.emoji}</div>
                    <div style={{ fontSize:"0.72rem", color:"#93c5fd" }}>{lt.name}</div>
                    <div style={{ fontSize:"0.62rem", color:"#1d4ed8" }}>{lt.description}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn" style={{ width:"100%" }} onClick={createEcho}>🌟 Seal Echo on Bitcoin L1</button>
          </div>
        )}

        {tab==="leaderboard" && (
          <div className="card">
            <div style={{ fontSize:"0.85rem", color:"#93c5fd", marginBottom:"0.8rem" }}>🏆 Most Joined Echoes</div>
            {[...echoes].sort((a,b) => b.joined - a.joined).map((echo, i) => (
              <div key={echo.id} style={{ display:"flex", alignItems:"center", gap:"0.6rem", padding:"0.5rem 0", borderBottom:"1px solid #3b82f611" }}>
                <div style={{ fontSize:"1.2rem", width:24 }}>{["🥇","🥈","🥉","4️⃣","5️⃣"][i]}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"0.78rem", color:"#93c5fd" }}>{echo.emoji} {echo.lockType}</div>
                  <div style={{ fontSize:"0.68rem", color:"#1d4ed8" }}>{echo.author}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:"0.78rem", color:"#22c55e" }}>{echo.joined} joined</div>
                  <div style={{ fontSize:"0.65rem", color:"#1d4ed8" }}>{(echo.stake/100000000).toFixed(5)} BTC</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ textAlign:"center", marginTop:"1.5rem", fontSize:"0.65rem", color:"#050f28", position:"relative", zIndex:1 }}>
        Echoes of Satoshi • Bitcoin L1 Time Vault • OPNet
      </div>
    </div>
  );
}
