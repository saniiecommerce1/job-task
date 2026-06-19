
import Navbar from "./components/layout/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
          <div className="bot d-flex justify-content-between align-items-center">
      <div className="xs_logo">
        <a href="/" className="logo img" title="Iqtechnologies">
          <img src="https://www.iqtechnologies.com/wp-content/uploads/2026/02/Layer_1-5.svg" alt="Iqtechnologies" title="Iqtechnologies"/>

        </a>
      </div>

      <div className="flex align-items-center">
   
      </div>
    </div>
      <Navbar />
      <AppRoutes />
    </>
  );
}

export default App;
