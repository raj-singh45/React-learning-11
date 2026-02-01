import Third from "./third";
import GlobalContext from "./Global" ;
import {useContext} from "react"; 


export default function Second(){
    const {count,setCount} = useContext(GlobalContext);

    return(
        <>
        <h1>Kiase hai app sab log {count}</h1>
        <Third />
        </>
    )
}