
import { useState } from "react";
import Counter from "./Counter";

function App() {
  const produtos = [
    { id: 1, nome: "Fone Bluetooth", preco: 150 },
    { id: 2, nome: "Smartwatch", preco: 220 },
    { id: 3, nome: "Teclado Gamer", preco: 180 },
    { id: 4, nome: "Mouse Sem Fio", preco: 90 }
  ];

  const [carrinho, setCarrinho] = useState([]);
  const [ultimoAdicionado, setUltimoAdicionado] = useState(null);

const [nome, setNome] = useState("");
const [erro, setErro] = useState(false);
const [compraFinalizada, setCompraFinalizada] = useState(false);

  function adicionarProduto(produto) {
    setCarrinho((carrinhoAtual) => [
      ...carrinhoAtual,
      produto
    ]);

    setUltimoAdicionado(produto.id);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <header className="bg-blue-700 text-white p-6 rounded-xl mb-8 text-center">
        <h1 className="text-3xl font-bold">
          Minha Loja Online
        </h1>
        <p className="mt-2">
          Carrinho de Compras - React e useState
        </p>
      </header>

      <div className="max-w-5xl mx-auto space-y-8">

        <Counter />

        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold mb-5">
            Nossos Produtos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {produtos.map((produto) => (
              <div
                key={produto.id}
                className="border p-5 rounded-xl"
              >
                <h3 className="text-lg font-bold">
                  {produto.nome}
                </h3>

                <p className="text-blue-700 font-bold my-3">
                  R$ {produto.preco.toFixed(2).replace(".", ",")}
                </p>

                <button
                  onClick={() => adicionarProduto(produto)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full"
                >
                  {ultimoAdicionado === produto.id
                    ? "Adicionado ✓"
                    : "Adicionar ao carrinho"}
                </button>
              </div>
            ))}

          </div>
        </section>
        
        {/* CARRINHO DE COMPRAS */}
        <section className="bg-white p-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold mb-5">
            Meu Carrinho ({carrinho.length} itens)
          </h2>

          {carrinho.length === 0 ? (
            <p className="text-gray-500">
              Seu carrinho está vazio.
            </p>
          ) : (
            <div className="space-y-3">

              {carrinho.map((produto, index) => (
                <div
                  key={`${produto.id}-${index}`}
                  className="flex justify-between items-center border-b pb-3"
                >

                  <div>
                    <p className="font-semibold">
                      {produto.nome}
                    </p>

                    <p className="text-gray-600">
                      R$ {produto.preco.toFixed(2).replace(".", ",")}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setCarrinho((carrinhoAtual) =>
                        carrinhoAtual.filter((_, i) => i !== index)
                      )
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
                  >
                    Remover
                  </button>

                </div>
              ))}

            </div>
          )}

          <div className="mt-5 text-right">
            <p className="text-xl font-bold">
              Total: R$ {carrinho.reduce(
                (soma, produto) => soma + produto.preco,
                0
              ).toFixed(2).replace(".", ",")}
            </p>
          </div>

        </section>
         
        {/* CHECKOUT */}
        <section className="bg-white p-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold mb-5">
            Finalizar Compra
          </h2>

          <form onSubmit={(e) => {
            e.preventDefault();

            if (nome.trim() === "") {
              setErro(true);
              return;
            }

            setErro(false);
            setCompraFinalizada(true);
          }}>

            <label className="block font-semibold mb-2">
              Nome completo:
            </label>

            <input
              type="text"
              value={nome}
              onChange={(e) => {
                setNome(e.target.value);
                setErro(false);
                setCompraFinalizada(false);
              }}
              placeholder="Digite seu nome"
              className={`w-full p-3 border rounded-lg outline-none ${
                erro
                  ? "border-red-500 border-2"
                  : "border-gray-300"
              }`}
            />

            {erro && (
              <p className="text-red-500 text-sm mt-2">
                O nome é obrigatório!
              </p>
            )}

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg mt-5 w-full"
            >
              Finalizar pedido
            </button>

          </form>

          {compraFinalizada && (
            <p className="bg-green-100 text-green-700 p-4 rounded-lg mt-4">
              Compra finalizada com sucesso! Obrigado, {nome}!
            </p>
          )}

        </section>



      </div>
    </main>
  );
}

export default App;
