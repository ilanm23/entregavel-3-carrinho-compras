
import { useState } from "react";

function Counter() {
  const [contador, setContador] = useState(0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center">
      <h2 className="text-xl font-bold mb-4">
        Meu Contador
      </h2>

      <p className="text-4xl font-bold text-blue-600 mb-4">
        {contador}
      </p>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => setContador(contador + 1)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          +
        </button>

        <button
          onClick={() => setContador(contador - 1)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          -
        </button>

        <button
          onClick={() => setContador(0)}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg"
        >
          Zerar
        </button>
      </div>
    </div>
  );
}

export default Counter;
