export default function Card({ label, value, color }) {
  return (
    <div className={`p-5 rounded-xl shadow-lg transform hover:scale-105 transition ${color} text-white`}>
      <div className="text-lg font-semibold">{label}</div>
      <div className="text-3xl font-bold">{value}</div>
    </div>
  );
}
