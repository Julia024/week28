import { useState } from 'react';
import styles from './form.module.css'; 

const Form2 = () => {

    const [value, setValue] = useState("");
    const [error, setError] = useState("");
    const [submittedValue, setSubmittedValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim() === "") {
            setError("Please enter a text.");
            setSubmittedValue("");
            return;
        } else {
            setError("")
            setSubmittedValue(value.toUpperCase());
            setValue("");
        }
    }
    return (
        <div className='form-wrapper'>
            <div  className="form-container">
                <input 
                type="text" 
                value={value} 
                onChange={e => setValue(e.target.value)} />

                <button 
                type="submit" 
                onClick={handleSubmit}
                >Submit</button>
            </div>
            {error && <span className={styles.error}>{error}</span>}

            {submittedValue && <p >{submittedValue}</p>}
        </div>
    )
}

export default Form2