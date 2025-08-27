import { useState, type ReactElement } from "react"

export const Counter = () : ReactElement => {

  const [count, setCount] = useState(0);

return(
<>
<h1>Räknare</h1>
<p>{count}</p>
<button onClick={() => setCount (count + 1)}> Räkna upp</button>
<button onClick = {() => setCount(count -1)}> Räkna ner</button>
</>  
);

}