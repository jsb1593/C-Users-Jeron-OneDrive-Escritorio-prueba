import ComponenteUno from './components/ComponenteUno';
import ComponenteDos from './components/ComponenteDos';
import Elementotres from './components/Elementotres';
import './index.css';

function App() {
  return (
    <>
      <ComponenteUno />
      <section className="seccion-cards">
        <Elementotres />
        <Elementotres />
        <Elementotres />
        <Elementotres />
      </section>
      <ComponenteDos />
    </>
  );
}

export default App;


