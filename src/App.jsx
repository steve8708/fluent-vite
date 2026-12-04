import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Components from "./pages/Components";
import Settings from "./pages/Settings";
import { Users } from "./pages/Users";
import Weather from "./pages/Weather";
import Population from "./pages/Population";
import MyAccount from "./pages/MyAccount";
import Navigation from "./components/Navigation";

import { FluentThemeProvider } from "./theme/ThemeProvider";
import "./App.css";

function App() {
  return (
    <FluentThemeProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navigation />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/components" element={<Components />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/users" element={<Users />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/population" element={<Population />} />
            <Route path="/myaccount" element={<MyAccount />} />
          </Routes>
        </main>
      </div>
    </FluentThemeProvider>
  );
}

export default App;
