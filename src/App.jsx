
import { useState } from 'react';
import './App.css'
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import app from './firebase/config';
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";





function App() {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [user, setUser] = useState(null);

  const provider = new GoogleAuthProvider();

  let submitHandler = (e) => {
    e.preventDefault();

    const auth = getAuth(app);


    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = "User already exists in database";
        setUser(errorMessage);
        // ..
      });



  }

  let googleSignIn = (e) => {
    e.preventDefault();
      const auth = getAuth(app);
    signInWithPopup(auth, provider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const user = result.user;
        // IdP data available using getAdditionalUserInfo(result)
        // ...
      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });
  }

  return (
    <>
      <h1>Vite + React</h1>
      <form action="" onSubmit={submitHandler}>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          value={email}
          placeholder="email"
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          value={password}
          placeholder="password"
        />
        <p>{user}</p>
        <button onClick={googleSignIn}>sign in with google</button>
        <button type="submit">submit</button>
      </form>
    </>
  )
}
export default App
