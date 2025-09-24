export default function HomePage() {
  return (
    <div className="text-center space-y-8">
      <section>
        <h1 className="text-4xl font-bold text-red-600">Welcome to Faisal Eats 🍔</h1>
        <p className="mt-3 text-lg text-gray-700">
          Enjoy delicious meals delivered straight to your doorstep. Explore our menu and order now!
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Fast Food</h3>
          <p className="mt-2 text-gray-600">Burgers, fries, sandwiches, and more.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Healthy Meals</h3>
          <p className="mt-2 text-gray-600">Salads, bowls, and fresh ingredients.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Desserts</h3>
          <p className="mt-2 text-gray-600">Cakes, pastries, and sweet treats.</p>
        </div>
      </section>
    </div>
  );
}
