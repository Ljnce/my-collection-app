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

  /*
    Method that save the token
    on the browser cache
  */
  const salvaToken = (e) => {
    try {
      e.preventDefault();
      if (!inputToken.trim()) throw new Error("Input error")
      localStorage.setItem('mnerdc_token', inputToken.trim());
      onSetApiToken(inputToken.trim());
      setInputToken('');
    } catch (errore) {
      console.error("Si è verificato un problema:", errore.message);
    }
  };

  return (
    <>
      <div className='mnc-login'>
        <h3>Insert your secret Key</h3>
        <form onSubmit={salvaToken}>
            {handleError && <p style={{ color: 'red' }}>{handleError}</p>}
            <input
              type="password"
              placeholder="Insert token..."
              value={inputToken}
              onChange={(e) => setInputToken(e.target.value)}
            />
            <button type="submit"
              className='mnc-button'
            >
              Save and login
            </button>
          </form>
      </div>
    </>
  );
}
