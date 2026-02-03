import Login from "./components/LoginComponent";
import Home from "./components/Home";
import { BrowserRouter, Routes, Route} from "react-router-dom";



const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/" element={<Home/>} />
      </Routes>
      </BrowserRouter>
      
    </div>
  );
};
export default App;
