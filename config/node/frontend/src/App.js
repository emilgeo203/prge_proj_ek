import {RouterProvider} from "react-router-dom";
import routes from "./routes/Router";
import './App.css';


function App() {
    return (<div className="app">
            <RouterProvider router={routes}/>
        </div>);
}

export default App;
