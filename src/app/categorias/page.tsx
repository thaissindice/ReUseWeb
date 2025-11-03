const cats = ["Tecnologia","Moda","Livros","Casa & Jardim","Esporte","Infantil"];
export default function Page() {
  return (
    <main className="max-w-[1170px] mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold text-[#2D565B]">Categorias</h1>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
        {cats.map((c)=>(
          <li key={c} className="border rounded p-4 text-center hover:bg-[#f0fdf4]">{c}</li>
        ))}
      </ul>
    </main>
  );
}
