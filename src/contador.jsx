import { useSelector, useDispatch } from "react-redux";
import { inc, dec, reset } from "./store";

export default function Contador() {
  const v = useSelector(s => s.contador.valor);
  const d = useDispatch();

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-500">
      
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
        
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          Contador
        </h1>

        <h2 className="text-6xl font-bold text-blue-600 mb-6">
          {v}
        </h2>

        <div className="flex gap-4 justify-center">
          
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-400 transition"
            onClick={() => d(dec())}
          >
            ➖
          </button>

          <button
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition"
            onClick={() => d(reset())}
          >
            🔄
          </button>

          <button
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-400 transition"
            onClick={() => d(inc())}
          >
            ➕
          </button>

        </div>

      </div>

    </div>
  );
}