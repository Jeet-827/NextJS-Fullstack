'use client'
import React, { useState } from 'react'
import axios from 'axios'
const page = () => {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const handleform = async (e) => {
        try {
            e.preventDefault()
            const data = { email, password, username }
            const res = await axios.post(
                '/api/signup',
                data,
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            )

            console.log(res.data)
            alert("user created ")
            setEmail("")
            setUsername("")
            setPassword("")
        } catch (error) {
            console.log(error)
        }

    }
    return (

        <>
            <div className='flex justify-center items-center h-screen bg-gray-100'>

                <form
                    onSubmit={handleform}
                    className='bg-white p-8 rounded-xl shadow-lg w-[350px] flex flex-col gap-4'
                >

                    <h1 className='text-3xl text-black font-bold text-center'>
                        Signup
                    </h1>

                    <input
                        type="text"
                        placeholder='Enter Username'
                        name="userName"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}

                        className=' text-black border border-gray-300 p-3 rounded-md outline-none focus:border-black'
                    />

                    <input
                        type="email"
                        placeholder='Enter Email'
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}

                        className='border text-black border-gray-300 p-3 rounded-md outline-none focus:border-black'
                    />

                    <input
                        type="password"
                        placeholder='Enter Password'
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}

                        className='border text-black border-gray-300 p-3 rounded-md outline-none focus:border-black'
                    />

                    <button
                        type='submit'
                        className='cursor-pointer bg-black text-white py-3 rounded-md hover:bg-gray-800 transition'
                    >
                        Signup
                    </button>

                </form>

            </div>

        </>
    )
}

export default page