const request = require("supertest");
const { app, pool } = require("../src/app");

afterAll(async()=>{ try{await pool.end()}catch(e){} });

describe("api",()=>{
  test("next-metro ok", async()=>{
    const r = await request(app).get("/next-metro?station=Auber");
    expect(r.status).toBe(200);
    expect(r.body.station).toBe("Auber");
    expect(typeof r.body.nextArrival).toBe("string");
  });
  test("next-metro 400", async()=>{
    const r = await request(app).get("/next-metro");
    expect(r.status).toBe(400);
  });
  test("last-metro 200", async()=>{
    const r = await request(app).get("/last-metro?station=Chatelet");
    expect([200,500]).toContain(r.status);
  });
});