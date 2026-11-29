// Saved product values may arrive as a JSON string; empty means every area.
export function toDeliveryAreaIds(value) {
  let list = value;
  if (typeof value === 'string') {
    try { list = JSON.parse(value); } catch { list = []; }
  }
  return Array.isArray(list) ? list.map(Number).filter((id) => id > 0) : [];
}
