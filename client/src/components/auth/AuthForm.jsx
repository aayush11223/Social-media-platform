'use client'

import { useState } from 'react';
import { Label } from '../ui/label.jsx';
import { Input } from '../ui/input.jsx';
import { Button } from "../ui/button.jsx"

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);

    const handleBtn = () => {

    }

    return (
        <div>

            <form action="">

                {!isLogin && (
                    <div>
                        <Label>Name</Label>
                        <Input required type="text" placeholder="Enter your name"></Input>
                    </div>
                )}

                <Label>Email</Label>
                <Input required type="email" placeholder="Enter your email"></Input>

                <Label>Password</Label>
                <Input required type="password" placeholder="Enter your password"></Input>

                <Button ><p>{isLogin ? "Login" : "Sign up"}</p> </Button>

                <p>{isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}</p>

                <Button onClick={handleBtn} ><p>{isLogin ? "Signup" : "Login"}</p> </Button>

            </form>

        </div>
    )
}

export default AuthForm