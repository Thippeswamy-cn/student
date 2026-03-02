function Card({ title, value }) {
  return (
    <div className="bg-white/60 backdrop-blur-lg shadow-lg rounded-2xl p-6 border border-gray-200 transition-all duration-300 hover:shadow-2xl">
      <h3 className="text-gray-600 text-lg">{title}</h3>
      <p className="text-3xl font-bold text-blue-600 mt-2">{value}</p>
    </div>
  );
}

export default Card;