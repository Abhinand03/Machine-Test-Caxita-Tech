import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Router from "./Router/Router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Router />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
