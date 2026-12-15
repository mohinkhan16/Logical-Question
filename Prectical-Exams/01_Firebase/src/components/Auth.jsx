
import { useState } from 'react'
import { firebaseAuth } from "../config/firebase"
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from 'firebase/auth'

const Auth = () => {

    const [auth, SetAuth] = useState({
        Email: "",
        Password: "",
    })

    const [user, SetUser] = useState("")
    const [isLogin, SetIsLogin] = useState(true)

    const handleChange = (field, e) => {
        SetAuth((prev) => {
            return {
                ...prev,
                [field]: e.target.value
            }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let result;

            if (isLogin) {
                result = await signInWithEmailAndPassword(
                    firebaseAuth,
                    auth.Email,
                    auth.Password
                )
            } else {
                result = await createUserWithEmailAndPassword(
                    firebaseAuth,
                    auth.Email,
                    auth.Password
                )
            }

            SetUser(result.user.email)
            console.log("User:", result.user)

        } catch (error) {
            console.log("Error:", error.message)
        }
    }

    return (
        <>
            <h2>{isLogin ? "Login" : "Register"}</h2>

            <form onSubmit={handleSubmit}>

                <label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={auth.Email}
                        onChange={(e) => handleChange("Email", e)}
                        required
                    />
                </label>

                <br /><br />

                <label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={auth.Password}
                        onChange={(e) => handleChange("Password", e)}
                        required
                    />
                </label>

                <br /><br />

                <button type="submit">
                    {isLogin ? "Login" : "Register"}
                </button>

            </form>

            <br />

            <button onClick={() => SetIsLogin(!isLogin)}>
                {isLogin ? "Create Account" : "Already Login"}
            </button>

            <h3>{user}</h3>
        </>
    )
}

export default Auth
