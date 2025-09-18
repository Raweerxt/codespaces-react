import './App.css';
import {BrowserRouter, Route, Routes, Link} from 'react-router-dom';
import Bmi from './Bmi';
import Hello from './Hello';
import Home from './Home';
import About from './About';
import List from './List';
function App() {
  return (
    <>
    <BrowserRouter>
      <div>
        <h1>Wellcome to my website</h1>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/bmi"> BMI Calculator</Link></li>
          <li><Link to="/hello">Hello</Link></li>
          <li><Link to="/hello?name=raweerat&surname=jomsritanapat">Hello Raweerat</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/list">Book List</Link></li>
        </ul>
      </div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/bmi" element={<Bmi/>}/>
        <Route path="/hello" element={<Hello/>}/>
        <Route path="/hello/:n" element={<Hello/>}/>
        <Route path="/hello/:n/:m" element={<Hello/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/list" element={<List/>}/>
      </Routes>
    </BrowserRouter>
    <h1>Footer</h1>
    </>
  );
}

export default App;
