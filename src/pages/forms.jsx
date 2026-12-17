import {TextField, Button , Box, Typography, TextareaAutosize } from '@mui/material'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { useState } from 'react'
import {toast} from 'react-toastify'




function Forms() {
    const [email, setEmail] = useState('')
    const [tel, setTel] = useState('')
    const [message, setMessage] = useState('')

    function hundelSubmit(e) {
        e.preventDefault()
        console.log({email, tel, message})

        if(email && tel && message) {
            toast.success("Form submitted successfully!")
        } else {
            toast.error('Something is wrong. Please try again.');
        }
    }

    return (
        <div>
            <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            <Typography variant="h1" sx={{ textAlign: "center", margin: "0.67em 0", fontSize: "2em" }}>Contact Us</Typography>

            <Box component="form" onSubmit={hundelSubmit} sx={{ maxWidth: "400px", margin: "0 auto" }}>
                <TextField label="Email" variant="outlined" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
                <TextField label="Tel" type="tel" variant="outlined" fullWidth margin="normal" value={tel} onChange={(e) => setTel(e.target.value)} />
                <TextareaAutosize
                    minRows={4}
                    placeholder="Enter your message"
                    style={{ width: "calc(100% - 28px)", height: "40px", marginTop: "16px", padding: "16px 14px" }}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <Button type="submit" variant="contained" fullWidth sx={{ marginTop: "20px" }}>Submit</Button>
            </Box>

        </div>
    );
}

export default Forms;