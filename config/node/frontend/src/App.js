import {RouterProvider} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import './App.css';


function App() {
    return (<div className="App">
            {/*<RouterProvider router={router}/>*/}

            <Home/>
            <About/>


        </div>);
}

export default App;
