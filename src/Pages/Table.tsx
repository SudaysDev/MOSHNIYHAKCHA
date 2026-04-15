import { atom, useAtom } from "jotai";
import { useState } from "react";

type Status = "active" | "idle";

interface Row {
  id: number;
  name: string;
  role: string;
  status: Status;
}


const rowsAtom = atom<Row[]>([
  { id: 1, name: "Алиса", role: "Designer",  status: "active" },
  { id: 2, name: "Боря",  role: "Developer", status: "idle"   },
  { id: 3, name: "Катя",  role: "Manager",   status: "active" },
]);


 function Table() {
  const [rows, setRows] = useAtom(rowsAtom);
  const [form, setForm] = useState({ name: "", role: "", status: "active" as Status });
  const [removing, setRemoving] = useState<number | null>(null);

  const handleAdd = () => {
    if (!form.name.trim() || !form.role.trim()) return;
    setRows(prev => [...prev, { id: Date.now(), ...form }]);
    setForm({ name: "", role: "", status: "active" });
  };

  const handleDelete = (id: number) => {
    setRemoving(id);
    setTimeout(() => {
      setRows(prev => prev.filter(r => r.id !== id));
      setRemoving(null);
    }, 300);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-lg font-medium mb-4">Team table</h2>

      {/* TABLE */}
      <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden mb-4">
        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
          <tr>
            {["Имя", "Роль", "Статус", ""].map(h => (
              <th key={h} className="px-4 py-3 text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-gray-400">
                Таблица пуста
              </td>
            </tr>
          )}
          {rows.map(row => (
            <tr
              key={row.id}
              className="border-t border-gray-100 transition-all duration-300"
              style={{
                opacity:   removing === row.id ? 0 : 1,
                transform: removing === row.id ? "translateX(12px)" : "none",
              }}
            >
              <td className="px-4 py-3 font-medium">{row.name}</td>
              <td className="px-4 py-3 text-gray-500">{row.role}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  row.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => handleDelete(row.id)}
                  className="text-red-400 hover:text-red-600 text-xs border border-gray-200 rounded px-2 py-1 transition-colors"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FORM */}
      <div className="flex gap-2 flex-wrap">
        <input
          className="flex-1 min-w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400"
          placeholder="Имя"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
        />
        <input
          className="flex-1 min-w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400"
          placeholder="Роль"
          value={form.role}
          onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
        />
        <select
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
          value={form.status}
          onChange={e => setForm(f => ({ ...f, status: e.target.value as Status }))}
        >
          <option value="active">active</option>
          <option value="idle">idle</option>
        </select>
        <button
          onClick={handleAdd}
          className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          + Добавить
        </button>
      </div>
    </div>
  );
}


export default Table