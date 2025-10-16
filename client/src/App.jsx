import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { useState } from 'react';
import View from './pages/View';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

function App() {
  const [searchItem, setSearchItem] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [redirectToProduct, setRedirectToProduct] = useState(null);



  return (
    <Router>
      <Navbar setSearchItem={setSearchItem}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        redirectToProduct={redirectToProduct}
        setRedirectToProduct={setRedirectToProduct}
      />
      <Routes>
        <Route path="/" element={<Home searchItem={searchItem} isLoggedIn={isLoggedIn}
          setModalOpen={setModalOpen}
          setRedirectToProduct={setRedirectToProduct}
        />} />
        <Route path="/product/:id" element={<View />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />

      </Routes>
    </Router>
  );
}

export default App;
