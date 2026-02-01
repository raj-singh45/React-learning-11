import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Second from "./second";
import GlobalContext from "./Global";




function App() {
    const [count, setCount] = useState(10);
    return (
        <>
            <GlobalContext.Provider value={{count, setCount}}>  
              
                <h1>Hello Raj Singh </h1>
                <Second/>
            </GlobalContext.Provider>
        </>
    )
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
//1 create context 
//provide data (provider) ko use andr: descendent (child, grandchild)
//consume => const data = useContext(GlobalContext) 

//isse bar bar props ko na dena pde  har file me 
//hum ek file bnate hai usme create krte hai Global context aur isko export krke hum kisi bhi child me joki Provider and props jo har bar bhej rhe hai  uski value ko acces kr skte hai hum main file ke descendent me 





