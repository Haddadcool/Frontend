import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GuruLayout from "./layouts/GuruLayout";
import guruRoutes from "./routes/guruRoutes";

const AppGuru = () => {
  return (
    <Router>
      <GuruLayout>
        <Routes>
          {guruRoutes.map(({ path, element }, i) => (
            <Route key={i} path={path} element={element} />
          ))}
        </Routes>
      </GuruLayout>
    </Router>
  );
};

export default AppGuru;
