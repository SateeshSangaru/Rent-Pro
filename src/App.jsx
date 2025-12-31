import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";
import { ModalProvider, useModal } from "./modal_sytems/DynamicModal";
import './App.css';

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ModalProvider>
        <Navbar />
        <AppRoutes />
      </ModalProvider>
    </div>
  );
}

export default App;