import MyComponent from "./MyComponent.jsx"
import MyComponent2 from "./MyComponent2.jsx"
import {Route, Routes} from 'react-router-dom'

function App() {

    return(
        <Routes>
          <Route path='/' element={<MyComponent/>}/>
          <Route path='/MyComponent2' element={<MyComponent2/>}/>
        </Routes>
    );
}

export default App
