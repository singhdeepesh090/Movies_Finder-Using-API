import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootswatch/dist/darkly/bootstrap.min.css';
import './App.css';
import Header from './Components/Header';
import Movieportal from './Components/Movieportal';

function App() {
  return (
    <div className="App">
      <Header/>
      <br/>
      <div className='container'>
        <Movieportal/>
      </div>
      
        

    </div>
  );
}

export default App;
