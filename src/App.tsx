import { Layout } from './components/Layout';
import { GeneratorForm } from './features/generator/GeneratorForm';
import './index.css';

function App() {
  return (
    <Layout>
      <div className="container">
        <GeneratorForm />
      </div>
    </Layout>
  );
}

export default App;
