import './App.css';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Weather from './Pages/Weather';
import Product from './Pages/Product';

export default function App() {
    return (
        <BrowserRouter>
            <NavLink to="/">Weather</NavLink>
            {'|'}
            <NavLink to="/product">Product</NavLink>

            <Routes>
                <Route path="/" element={<Weather />} />
                <Route path="/product" element={<Product />} />
            </Routes>
        </BrowserRouter>
    );
}