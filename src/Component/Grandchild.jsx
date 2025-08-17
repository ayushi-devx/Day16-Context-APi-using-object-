import { useContext } from "react";
import { csscontext, datacontext } from "../App";

function Grandchild(){
    const data=useContext(datacontext);
    const {css,setcss}=useContext(csscontext);
    return(
        <div  style={{background:css.background,color:css.color,fontSize:css.fontSize,textAlign:"center"}}>
            <h1 >{data.profession}</h1>
        <h2>{data.name}</h2>
        <h2>{data.age}</h2>
        <button onClick={()=>setcss({...css,background:"black",color:"white",height:"300px", })}>change-theme</button>
        </div>
    )
}
export default Grandchild;