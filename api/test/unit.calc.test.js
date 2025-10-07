const { nextFromHeadway } = require("../src/app");

describe("nextFromHeadway",()=>{
  test("adds 3 minutes",()=>{
    const real = Date;
    const fakeNow = new Date("2025-01-01T10:00:00Z");
    global.Date = class extends Date{ constructor(...a){ return a.length? super(...a): new real(fakeNow) } };
    const v = nextFromHeadway(3);
    global.Date = real;
    expect(v).toBe("10:03");
  });
  test("adds value even if past headway",()=>{
    const real = Date;
    const fakeNow = new Date("2025-01-01T10:59:00Z");
    global.Date = class extends Date{ constructor(...a){ return a.length? super(...a): new real(fakeNow) } };
    const v = nextFromHeadway(3);
    global.Date = real;
    expect(v).toBe("11:02");
  });
});