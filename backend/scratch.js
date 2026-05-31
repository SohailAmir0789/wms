function getPKTShiftStart() {
  const now = new Date();
  const pktTime = new Date(now.getTime() + (5 * 60 * 60 * 1000));
  const hours = pktTime.getUTCHours();
  
  const shiftStartPKT = new Date(pktTime);
  shiftStartPKT.setUTCMinutes(0, 0, 0);
  
  if (hours >= 8 && hours < 20) {
    shiftStartPKT.setUTCHours(8);
  } else if (hours >= 20) {
    shiftStartPKT.setUTCHours(20);
  } else {
    shiftStartPKT.setUTCDate(shiftStartPKT.getUTCDate() - 1);
    shiftStartPKT.setUTCHours(20);
  }
  
  const shiftStartUTC = new Date(shiftStartPKT.getTime() - (5 * 60 * 60 * 1000));
  return {
    nowUTC: now.toISOString(),
    nowPKT: pktTime.toISOString(),
    hoursPKT: hours,
    shiftStartPKT: shiftStartPKT.toISOString(),
    shiftStartUTC: shiftStartUTC.toISOString(),
  };
}

console.log("Current:", getPKTShiftStart());

// Test 7 AM PKT
const _Date = Date;
global.Date = class extends _Date {
  constructor(...args) {
    if (args.length) return new _Date(...args);
    // return a fixed time: 2026-05-07T07:00:00+05:00 => 02:00:00Z
    return new _Date('2026-05-07T02:00:00Z');
  }
};
console.log("7 AM PKT:", getPKTShiftStart());

// Test 9 AM PKT
global.Date = class extends _Date {
  constructor(...args) {
    if (args.length) return new _Date(...args);
    // return a fixed time: 2026-05-07T09:00:00+05:00 => 04:00:00Z
    return new _Date('2026-05-07T04:00:00Z');
  }
};
console.log("9 AM PKT:", getPKTShiftStart());

// Test 9 PM PKT
global.Date = class extends _Date {
  constructor(...args) {
    if (args.length) return new _Date(...args);
    // return a fixed time: 2026-05-07T21:00:00+05:00 => 16:00:00Z
    return new _Date('2026-05-07T16:00:00Z');
  }
};
console.log("9 PM PKT:", getPKTShiftStart());

