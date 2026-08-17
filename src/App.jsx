import Navbar from "./components/dashboard/Navbar.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <AppRoutes />
    </div>
  );
}

export default App;