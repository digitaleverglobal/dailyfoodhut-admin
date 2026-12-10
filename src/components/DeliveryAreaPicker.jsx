import { useEffect, useState } from 'react';
import { deliveryAreaService } from '../services/websiteService';

// Delivery areas (Website Setting → Delivery Area) a product ships to. The checkout shows
// only the ticked ones for this product; with none ticked it shows them all.
export default function DeliveryAreaPicker({ value, onChange }) {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    deliveryAreaService
      .getAll({ status: 'Active', limit: 100 })
      .then((res) => setAreas(res.data || []))
      .catch(() => setAreas([]))
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) =>
    onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);

  return (
    <div className="mb-5">
      <span className="block text-xs font-semibold text-gray-600 mb-2">Delivery Area</span>
      {loading ? (
        <p className="text-xs text-gray-400">Loading...</p>
      ) : areas.length === 0 ? (
        <p className="text-xs text-gray-400">No active delivery area. Add one in Website Setting → Delivery Area.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {areas.map((area) => {
            const checked = value.includes(Number(area.Id));
            return (
              <label key={area.Id}
                className={`flex items-center gap-2 border rounded-lg px-3 py-2 text-sm cursor-pointer transition ${
                  checked ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-300 text-gray-700'
                }`}>
                <input type="checkbox" checked={checked} onChange={() => toggle(Number(area.Id))}
                  className="accent-teal-600" />
                {area.area}
                <span className="text-xs text-gray-500">৳{Number(area.charge ?? 0).toLocaleString()}</span>
              </label>
            );
          })}
        </div>
      )}
      <p className="text-[11px] text-gray-400 mt-1.5">
        Checkout shows only the selected areas for this product/offer. None selected = all areas.
      </p>
    </div>
  );
}
