import Navbar from './Components/Navbar';
import Form from './Components/Form';
import React,{ useState } from 'react';
import Alert from './Components/Alert';
// import About from './Components/About';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";
function App() {
  const [mode, setMode] = useState("light");
  const [text , setText] = useState("lightMode");
  const [alert ,setAlert] = useState(null);
  const showAlert = (message , type)=>{
    setAlert({
      msg : message,
      type : type
    })
    setTimeout(() => {
    setAlert(null);
    }, 2000);
  }
  const toggleMode = ()=>{
    if (mode === "light"){
    setMode("dark");
    setText("darkMode")
    document.body.style.backgroundColor = "#198754";
    showAlert("Dark Mode has been Enabled","success");
    document.title = "Dark Mode "
    }
    else{
      setMode('light');
      setText('light Mode');
      document.body.style.backgroundColor = "white";
      document.title="light Mode"
      setTimeout(() => {
        document.title="Text utils"
      }, 2000);
    }

  }
  return (
    <>
    <Navbar title="Gaming" mode={mode} toggleMode={toggleMode} text={text}/>
    <Alert  alert={alert}/>
    <div className="container my-3">
    <Form header="write the text" mode={mode} toggleMode={toggleMode} showAlert={showAlert}/>
  {/* <Router>
      <Routes>
      <Route path="/about" element={<About/>}/>
      <Route path="/" element={<Form header="write the text" mode={mode} toggleMode={toggleMode} showAlert={showAlert}/>}/>
      </Routes>
</Router> */}
    </div>
</>
  );
}



export default App;
