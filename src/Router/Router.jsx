import React from "react";
import { Route, Routes } from "react-router-dom";

import AppLayout from "../layout/AppLayout";
import Home from "../pages/Home";

function Router() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />}></Route>
      </Route>
    </Routes>
  );
}

export default Router;
