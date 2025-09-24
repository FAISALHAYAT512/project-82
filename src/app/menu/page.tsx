export default function MenuPage() {
  const menuItems = [
    { name: "Cheeseburger", price: "$5" },
    { name: "Grilled Chicken Salad", price: "$7" },
    { name: "Margherita Pizza", price: "$8" },
    { name: "Chocolate Cake", price: "$4" },
    { name: "Pasta Alfredo", price: "$6" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-red-600 mb-6">🍽️ Our Menu</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {menuItems.map((item, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-2xl hover:shadow-xl transition flex justify-between items-center">
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-700 font-medium">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
