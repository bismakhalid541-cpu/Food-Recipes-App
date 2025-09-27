import logo from './logo.svg';
import './App.css';
import Container from './Components/Container';
import Cards from './Components/Cards';
import Recipes from './Components/Recipes';
import { BrowserRouter,Routes,Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      
     
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Container />}></Route>
        <Route path='/recipes/:id' element={ <Recipes />}></Route>
      </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
