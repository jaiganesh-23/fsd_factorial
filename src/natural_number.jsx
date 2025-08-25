import React, { useState } from 'react'

const natural_number = () => {
  let [n, setN] = useState(0);
  let [numbers, setNumbers] = useState([0]);

  return (
    <div>
      <form>
        <label htmlFor="n">Enter a number N:</label>
        <input type="number" value={n} onChange={(e) => {
            setN(e.target.value);
            let num = parseInt(e.target.value);
            if (num >= 0) {
              setNumbers(Array.from({ length: num }, (_, i) => i + 1));
            } else {
              setNumbers([0]);
            }
          }} name='n' id='n' />
          <p>{numbers.join(",")}</p>
      </form>
    </div>
  )
}

export default natural_number;