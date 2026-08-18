import Header from './components/Header.jsx';
import SideBar from './components/SideBar.jsx';
import ProductList from './components/ProductList.jsx';

function App() {
  return (
    <div>
      <Header />
      <SideBar />

      <main>
        <h2>Products</h2>
        <ProductList />
      </main>
    </div>
  );
}

export default App;