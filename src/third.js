import { useContext } from "react";
import GlobalContext from "./Global";

export default function Third(){
    //ye object return krke dega us object se hum count setCount ko nikal rhe hai
    const {count,setCount} = useContext(GlobalContext);         
    return(
        <>
        <h1>I am printing {count}</h1>     
        <button onClick = {()=>setCount(count+5)}>increment</button>
        </>
    )
}