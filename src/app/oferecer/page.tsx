export default function Page() {
  return (
    <main className="max-w-[1170px] mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold text-[#2D565B]">Oferecer produto</h1>
      <form className="mt-6 grid gap-4 max-w-xl">
        <input className="border p-3 rounded" placeholder="Título do item" />
        <textarea className="border p-3 rounded" rows={4} placeholder="Descrição"></textarea>
        <select className="border p-3 rounded">
          <option>Categoria</option><option>Tecnologia</option><option>Moda</option><option>Casa</option>
        </select>
        <input className="border p-3 rounded" placeholder="Cidade/UF" />
        <button className="bg-[#2D565B] text-white rounded px-5 py-3 w-fit">Publicar (demo)</button>
      </form>
      <p className="text-sm text-gray-500 mt-2">* Protótipo: sem persistência de dados.</p>
    </main>
  );
}
