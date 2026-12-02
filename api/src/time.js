'use strict';

const pad = (n, len = 2) => String(n).padStart(len, '0');

function format(date, shiftMs) {
  const d = new Date(date.getTime() + shiftMs);
  return (
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}` +
    `.${pad(d.getUTCMilliseconds(), 3)}+07:00`
  );
}

function toVietnamISO(date = new Date()) {
  return format(date, 7 * 3600 * 1000);
}

// Spark lưu giờ Việt Nam trong DATETIME2. mssql trả giờ đó qua các trường UTC của Date, nên chỉ cần gắn +07:00.
function dbToVietnamISO(value) {
  if (value === null || value === undefined) return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return format(d, 0);
}

// Ghi DATETIME2 bằng giờ Việt Nam, bỏ offset.
function toDbWallString(date) {
  return toVietnamISO(date).slice(0, 23);
}

const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

function parseISOWithOffset(str) {
  if (typeof str !== 'string' || !ISO_WITH_OFFSET.test(str)) return null;
  const d = new Date(str);
  return Number.isNaN(d.getTime()) ? null : d;
}

module.exports = { toVietnamISO, dbToVietnamISO, toDbWallString, parseISOWithOffset };
