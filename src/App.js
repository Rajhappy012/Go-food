// src/App.js
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-dark-5/dist/css/bootstrap-dark.min.css';

// ✅ Correct imports (all should be default exports from their files)
import Home from './screens/Home';
import Login from './screens/Login';
import Signup from './screens/Signup';
import MyOrder from './screens/MyOrder';
import Community from './screens/community';   // 🔥 Make sure filename is `Community.js` (capital C)
import RestaurantHome from './screens/RestaurantHome';
import Surplus from './screens/Surplus';
import Fresh from './screens/Fresh';
import Explore from './screens/Explore';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import { CartProvider } from './components/ContextReducer';
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />   {/* ✅ Consumer default homepage */}
                </ProtectedRoute>
              }
            />

            <Route
              path="/myorder"
              element={
                <ProtectedRoute>
                  <MyOrder />
                </ProtectedRoute>
              }
            />

            {/* Role Based Dashboards */}
            <Route
              path="/community"
              element={
                <ProtectedRoute>
                  <Community />
                </ProtectedRoute>
              }
            />

            <Route
              path="/restaurant"
              element={
                <ProtectedRoute>
                  <RestaurantHome />
                </ProtectedRoute>
              }
            />

            <Route
              path="/consumer"
              element={
                <ProtectedRoute>
                  <Home />   {/* ✅ Consumers reuse Home.js */}
                </ProtectedRoute>
              }
            />

            {/* Other app features */}
            <Route
              path="/surplus"
              element={
                <ProtectedRoute>
                  <Surplus />
                </ProtectedRoute>
              }
            />

            <Route
              path="/fresh"
              element={
                <ProtectedRoute>
                  <Fresh />
                </ProtectedRoute>
              }
            />

            <Route
              path="/explore"
              element={
                <ProtectedRoute>
                  <Explore />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
