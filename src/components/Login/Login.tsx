import React, {useState} from 'react';
import './Login.css';

type LoginProps = {
  onSetApiToken: (apiToken: string) => void;
  handleError: string | null;
};

export default function Login({ 
  onSetApiToken,
  handleError
  }: LoginProps) {
  const [inputToken, setInputToken] = useState('');

  // 2. Salva la chiave nel telefono quando premi il bottone
  const salvaToken = (e) => {
    try {
      e.preventDefault();
      if (!inputToken.trim()) throw new Error("Input error")
      localStorage.setItem('my_api_token', inputToken.trim());
      onSetApiToken(inputToken.trim());
      setInputToken('');
    } catch (errore) {
      console.error("Si è verificato un problema:", errore.message);
    }
  };

  return (
    <>
    <div className='mnc-login'>
      <h3>Insert your Secret Key</h3>
      <form onSubmit={salvaToken}>
          {handleError && <p style={{ color: 'red' }}>{handleError}</p>}
          <input
            type="password"
            placeholder="Incolla il tuo token..."
            value={inputToken}
            onChange={(e) => setInputToken(e.target.value)}
          />
          <button type="submit"
            className='mnc-button'
          >Salva e accedi</button>
        </form>
    </div>
    </>
  );
}
