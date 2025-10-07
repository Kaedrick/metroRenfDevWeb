const express = require("express");
const { Pool } = require("pg");
const app = express();
app.use(express.json());

const pool = new Pool({
  user: process.env.PGUSER || "app",
  password: process.env.PGPASSWORD || "app",
  database: process.env.PGDATABASE || "dernier_metro",
  host: process.env.PGHOST || "postgres",
  port: Number(process.env.PGPORT || 5432),
  max: 5,
  idleTimeoutMillis: 10000
});

function pad(n){return n.toString().padStart(2,"0")}
function addMin(date, m){return new Date(date.getTime()+m*60000)}
function nextFromHeadway(mins){
  const now = new Date();
  const next = addMin(now, mins);
  return pad(next.getHours())+":"+pad(next.getMinutes());
}

app.get("/health", (_req, res)=>res.json({ok:true}));

app.get("/next-metro",(req,res)=>{
  const station = (req.query.station||"").toString().trim();
  if(!station) return res.status(400).json({error:"station"});
  return res.json({station, line:"M1", headwayMin:3, nextArrival: nextFromHeadway(3)});
});

app.get("/last-metro", async (req,res)=>{
  const station = (req.query.station||"").toString().trim();
  if(!station) return res.status(400).json({error:"station"});
  try{
    const rows = await pool.query("select key,value from config where key in ($1,$2)",["metro.defaults","metro.last"]);
    const map = new Map(rows.rows.map(r=>[r.key,r.value]));
    const defs = map.get("metro.defaults");
    const last = map.get("metro.last");
    if(!defs||!last) return res.status(500).json({error:"config"});
    const data = {
      station,
      lastMetro: last[station] || defs["NonStation"],
      line: defs["line"],
      tz: defs["tz"]
    };
    return res.json(data);
  }catch(e){
    return res.status(500).json({error:"internal"});
  }
});

app.use((_req,res)=>res.status(404).json({error:"not found"}));

module.exports = { app, pool, nextFromHeadway };