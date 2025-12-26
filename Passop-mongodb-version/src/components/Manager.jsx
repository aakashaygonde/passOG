import { useState, useRef, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000")
        let passwords = await req.json();
        console.log(passwords)
        setPasswordArray(passwords)
    }

    useEffect(() => {
        getPasswords()
    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "bottom-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("/icons/hidden.png")) {
            ref.current.src = "/icons/show.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "/icons/hidden.png"
        }

    }

    // const savePassword = async () => {
    //     if (form.site.length > 3 && form.username.length > 1 && form.password.length > 3) {

    //         // if any such id exsists in db, delete it
    //         await fetch("http://localhost:3000/", {method: "DELETE" , headers: {"Content-Type": "application/json"}, 
    //         body: JSON.stringify({id: form.id}) })

    //         setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
    //         await fetch("http://localhost:3000/", {method: "POST" , headers: {"Content-Type": "application/json"}, 
    //         body: JSON.stringify({...form, id:uuidv4() }) })
    //         // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
    //         // console.log([...passwordArray, form])
    //         setform({ site: "", username: "", password: "" })
    //         toast('Password Saved!', {
    //             position: "bottom-right",
    //             autoClose: 5000,    
    //             hideProgressBar: true,
    //             closeOnClick: false,
    //             pauseOnHover: true,
    //             draggable: true,
    //             progress: undefined,
    //             theme: "dark",
    //         });
    //     }
    //     else {
    //         toast('Error: Password Not Saved!', {
    //             position: "bottom-right",
    //             autoClose: 5000,
    //             hideProgressBar: true,
    //             closeOnClick: false,
    //             pauseOnHover: true,
    //             draggable: true,
    //             progress: undefined,
    //             theme: "dark",
    //         });
    //     }
    // }

    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 1 && form.password.length > 3) {

            // EDIT case
            if (form.id) {
                await fetch("http://localhost:3000/", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: form.id })
                });
            }

            const newPassword = { ...form, id: form.id || uuidv4() };

            setPasswordArray([...passwordArray, newPassword]);

            await fetch("http://localhost:3000/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newPassword)
            });

            setform({ site: "", username: "", password: "" });

            toast('Password Saved!');
        }
    };


    const editPassword = (id) => {
        console.log("Editing password with Id ", id)
        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const deletePassword = async (id) => {
        console.log("Deleting password with Id ", id)
        let c = confirm("Do you really want to delete the password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", {
                method: "DELETE", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            })
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            toast('Password Deleted!', {
                position: "bottom-right",
                autoClose: 5000,
                hideProgressBar: true,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }

    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }


    return (
        <>
            <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-blue-50 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[6rem_4rem]">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]">
                </div>
            </div>

            <div className="p-3 md:pt-3 md:mycontainer min-h-[89vh] ">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-blue-500'>&lt;</span>
                    <span className='font-bold '>Pass</span>
                    <span className='text-blue-500'>OG /&gt;</span>
                </h1>
                <p className='text-blue-700 text-lg text-center'> Your OG password Manager </p>
                <div className="text-black p-4 flex flex-col gap-8 items-center">
                    <input type="text" value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='bg-white rounded-full w-full px-4 py-1 border border-blue-500 outline-blue-800 ' name='site' />
                    <div className="flex flex-col md:flex-row w-full gap-8 justify-between">
                        <input type="text" value={form.username} onChange={handleChange} placeholder='Enter Username' className='bg-white rounded-full w-full px-4 py-1 border border-blue-500 outline-blue-800' name='username' />
                        <div className="relative">

                            <input type="password" ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='bg-white rounded-full w-full px-4 py-1 border border-blue-500 outline-blue-800' name='password' />
                            <span className='absolute right-0 cursor-pointer ' onClick={showPassword}>
                                <img ref={ref} className='p-2 w-9 ' src="/icons/hidden.png" alt="eyecross " />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePassword} className='flex justify-center items-center bg-blue-500 hover:bg-blue-400 rounded-full border  border-blue-800 px-8 py-2 w-fit '>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save Credentials</button>

                </div>

                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div> No passwords to Show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                        <thead className=' bg-blue-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-blue-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='py-2 border border-white text-center'>
                                        <div className='flex justify-center items-center '>
                                            <a href={item.site} target='_blank'>{item.site}</a>
                                            <div className="copyicon size-5 cursor-pointer hover:invert-25 p-1" onClick={() => { copyText(item.site) }}>
                                                <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M18 3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1V9a4 4 0 0 0-4-4h-3a1.99 1.99 0 0 0-1 .267V5a2 2 0 0 1 2-2h7Z" clipRule="evenodd" />
                                                    <path fillRule="evenodd" d="M8 7.054V11H4.2a2 2 0 0 1 .281-.432l2.46-2.87A2 2 0 0 1 8 7.054ZM10 7v4a2 2 0 0 1-2 2H4v6a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center '>
                                        <div className='flex justify-center items-center '>
                                            <span> {item.username} </span>
                                            <div className="copyicon  size-5 cursor-pointer hover:invert-25 p-1" onClick={() => { copyText(item.username) }}>
                                                <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M18 3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1V9a4 4 0 0 0-4-4h-3a1.99 1.99 0 0 0-1 .267V5a2 2 0 0 1 2-2h7Z" clipRule="evenodd" />
                                                    <path fillRule="evenodd" d="M8 7.054V11H4.2a2 2 0 0 1 .281-.432l2.46-2.87A2 2 0 0 1 8 7.054ZM10 7v4a2 2 0 0 1-2 2H4v6a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center '>
                                        <div className='flex justify-center items-center '>
                                            <span>{"*".repeat(item.password.length)}</span>
                                            <div className="copyicon  size-5 cursor-pointer hover:invert-25 p-1" onClick={() => { copyText(item.password) }}>
                                                <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M18 3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1V9a4 4 0 0 0-4-4h-3a1.99 1.99 0 0 0-1 .267V5a2 2 0 0 1 2-2h7Z" clipRule="evenodd" />
                                                    <path fillRule="evenodd" d="M8 7.054V11H4.2a2 2 0 0 1 .281-.432l2.46-2.87A2 2 0 0 1 8 7.054ZM10 7v4a2 2 0 0 1-2 2H4v6a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center '>
                                        <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/fikcyfpp.json"
                                                trigger="hover"
                                                stroke="bold"
                                                colors="primary:#000000,secondary:#000000"
                                            >
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/xyfswyxf.json"
                                            trigger="hover">
                                        </lord-icon></span>
                                    </td>
                                </tr>
                            })}

                        </tbody>
                    </table>}
                </div>
            </div >
        </>
    )
}

export default Manager
