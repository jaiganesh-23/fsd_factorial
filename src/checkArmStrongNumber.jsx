import React from 'react'

const checkArmStrongNumber = () => {
    const [number, setNumber] = React.useState(0);
    const [result , setResult] = React.useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const num = parseInt(number);
        const sum = String(num).split('').reduce((acc, digit) => acc + Math.pow(parseInt(digit), String(num).length), 0);
        if (sum === num) {
            setResult(`${num} is an Armstrong number`);
        } else {
            setResult(`${num} is not an Armstrong number`);
        }
    }
    
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor='number'>Enter a number:</label>
            <input type="number" value={number} onChange={(e) => setNumber(e.target.value)}  id='number' name='number'/>
            <button type='submit'>Submit</button>
            <p>{result}</p>
        </form>
    </div>
  )
}

export default checkArmStrongNumber