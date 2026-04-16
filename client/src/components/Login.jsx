
import { useState } from 'react'

function Login({ onLogin }) {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLogin, setIsLogin] = useState(true)

    const url = isLogin ? "http://localhost:3000/login" : "http://localhost:3000/register"

    const handleSubmit = async () => {
        if (!email || !password) {
            alert("Please fill all the fields")
            return
        }
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                password
            })
        })
        const data = await res.json()
        if (isLogin) {
            if (!data.token) {
                alert(data.message)
                return
            }
            localStorage.setItem("token", data.token)
            onLogin()
        }
        else {
            alert("Registered successfully!")
            setIsLogin(true)
            setEmail("")
            setPassword("")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">

            <div className="bg-white p-8 rounded-2xl shadow-lg w-80">

                <h2 className="text-2xl font-bold text-center mb-6">
                    {isLogin ? "Welcome Back" : "Create Account"}
                </h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
                >
                    {isLogin ? "Login" : "Register"}
                </button>

                <p
                    onClick={() => setIsLogin(!isLogin)}
                    className="mt-4 text-sm text-center text-blue-500 cursor-pointer hover:underline"
                >
                    {isLogin
                        ? "New here? Create an account"
                        : "Already have an account? Login"}
                </p>

            </div>
        </div>
    )
}

export default Login