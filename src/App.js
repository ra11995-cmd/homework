import './App.css';
import Header from './components/header/Header';
import Content from './components/content/Content';
import Footer from './components/footer/Footer';

function App() {
  return (
    <div className="App">
      <Header />

      {}
      <div className="content-wrapper">
        <Content />
      </div>

      <Footer />
    </div>
  );
}

export default App;
