import Card from "../components/Card";
function Home() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">Bienvenido a Technova</h1>
      <p>Soluciones tecnológicas innovadoras para empresas modernas.</p>

      <div className="row mt-4">
        <Card
          titulo="Desarrollo de Software"
          descripcion="Creamos aplicaciones personalizadas adaptadas a tus necesidades."
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRndQgrqFjZghl-tmHYA2EHQZGmjPC8IP7NuQ&s"
        />
        <Card
          titulo="Inteligencia Artificial"
          descripcion="Implementamos soluciones de IA para optimizar procesos."
          imagen="https://www.esneca.com/wp-content/uploads/evolucion-inteligencia-artificial.jpg"
        />
        <Card
          titulo="Consultoría Digital"
          descripcion="Asesoramos en transformación digital y estrategias tecnológicas."
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStbpf7OAQaLVg7QrknZqMMHFpksuZf3uymvQ&s"
        />
      </div>
    </div>
  );
}
export default Home;

