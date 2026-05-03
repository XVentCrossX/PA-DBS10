import { useEffect, useState } from "react";

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title:
        "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/500",
    },
  ],
};

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-slate-900 text-white shadow-md">
      <h1 className="text-xl font-bold tracking-wide">Lando Akmalkane Airell Muhammad</h1>

      <ul className="flex gap-6 text-sm font-medium">
        <li className="hover:text-blue-300 cursor-pointer">Home</li>
        <li className="hover:text-blue-300 cursor-pointer">Profile</li>
        <li className="hover:text-blue-300 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}

function Card({ item }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <h2 className="text-lg font-bold text-slate-800 mb-3 capitalize">
          {item.title}
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
          {item.body}
        </p>
      </div>
    </div>
  );
}

function CounterDemo() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`The number ${count} is divisible by 10!`);
    }
  }, [count]);

  return (
    <section className="bg-white rounded-2xl shadow-md p-8 text-center mb-10">
      <h2 className="text-2xl font-bold text-slate-800 mb-3">
        Website Counter Demo
      </h2>

      <p className="text-slate-500 mb-6">
        Counter thingy, will gave out alert when it divideable by 10! :3333
      </p>

      <div className="text-6xl font-bold text-blue-600 mb-6">{count}</div>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => setCount(count - 1)}
          className="px-6 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
        >
          -
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-6 py-2 rounded-xl bg-slate-700 text-white font-semibold hover:bg-slate-800 transition"
        >
          Reset
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="px-6 py-2 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition"
        >
          +
        </button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="px-6 py-10 max-w-7xl mx-auto">
        <section className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Brr brr patapim
          </h1>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Tung Tung Tung Sahur
          </p>
        </section>

        <CounterDemo />

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Article Cards
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {response.results.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}