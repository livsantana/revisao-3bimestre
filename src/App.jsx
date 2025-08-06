import { useState } from "react";
export function App() {
  const [numero1, setN1] = useState(0);
  const [numero2, setN2] = useState(0);
  const [result, setResult] = useState(0);
  const [jaSomei, setJaSomei] = useState(false);
  
  function soma(e){
    e.preventDefault()
    setResult(numero1+numero2)
  }

  if(jaSomei ===false) {
    setJaSomei(true)
  }
  
  return(

    <div>
      <h1>soma</h1>

      <form action="">
       <input type="number" placeholder='digita um numero' value={numero1} onChange={(e) =>setN1(e.target.valueAsNumber)}/> <br />
       <input type="number" placeholder='digita outro numero' value={numero2} onChange={(e) => setN2(e.target.valueAsNumber)}/>
    
      </form>
      <button onClick={soma}>soma</button>

    {jaSomei === true && <p> Resultado: {result} </p>}
    </div>
  )
}
