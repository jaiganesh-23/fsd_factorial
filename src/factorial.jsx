import React,{useState} from 'react'

function factorial() {
  let [n, setN] = useState(0);
  let [factorial, setFactorial] = useState(1);
  
    return (
      <div>
        <form>
          <label htmlFor="n">Enter a number N:</label>
            <input type="number" value={n} onChange={(e) => {
                setN(e.target.value);
                let num = parseInt(e.target.value);
                if (num >= 0) {
                    let fact = 1;
                    for (let i = 1; i <= num; i++) {
                    fact *= i;
                    }
                    setFactorial(fact);
                } else {
                    setFactorial(1);
                }
                }} name='n' id='n' />
            <p>Factorial of {n} is: {factorial}</p>
        </form>
      </div>
    )
}

export default factorial