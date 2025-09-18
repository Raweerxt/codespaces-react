// import { useState } from 'react';
// import './Hello.css'



// function Item({name,isPacked}){
//     return <li>{isPacked ? <s>{name} ✅</s> : name}</li>;
// }

// export default function Hello(){
//     const [count,setCount]=useState(0);
//     const [value,setValue]=useState("type here!!");
//     const [values,setValues]=useState("");
//     return (<>
//         <ol>
//             <Item name="Apple" isPacked={true} />
//             <Item name="Banana"isPacked={true}/>
//             <Item name="Cherry"isPacked={false}/>
//         </ol>

//         <input type="text" value={value} 
//         onChange={(e)=>setValue(e.target.value)}/>
//         <h1>You type {value.length} chars!</h1>

//         <input type="number" value={values} 
//         onChange={(e)=>setValues(e.target.value)}/>
//         <h2>{parseFloat(values)} Miles = {(parseFloat(values)*1.609344).toFixed(2)} Kilometers</h2>
//         <h2>{parseFloat(values)} เซลเซียส(°C) = {(parseFloat(values)+273.15).toFixed(2)} เคลวิน(K)</h2>

//         <button onClick={()=>setCount(count+1)}>บวก</button>
//         <button onClick={()=>setCount(0)}>reset</button>
//         <button onClick={()=>setCount(count-1)}>ลบ</button>
//         <p>You click {count} times</p>

//         <p onMouseDown={()=>console.log("Mouse Down")}
//             onMouseUp={()=>console.log("Mouse Up")}
//             >You click {count} times</p>
//         </>
//     );
// };

import { useLocation, useParams } from "react-router-dom";
import './Hello.css'
export default function Hello({props}) {
    const {n,m} = useParams();
    const urlString= new URLSearchParams(useLocation().search);
    const name=urlString.get("name"); //ด้านหลังต้องตรงกับที่ส่งมา (จากlink)
    const s=urlString.get("surname");
    return (
        <>
            <h1>Hello {n} {m} {name} {s}</h1>
        </>
    );
}