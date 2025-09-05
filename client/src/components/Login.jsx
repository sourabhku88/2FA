import React, { useState, useRef } from 'react';
import { toast } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import OTPInput from 'otp-input-react';
import axios from "axios"
const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [OTP, setOTP] = useState('');
    const modalRef = useRef(null); // Ref to access modal DOM element

    const submitHandler = (e) => {
        e.preventDefault();

        if (username === 'sourabh8877' && password === '5856') {
            toast.success('Login successful');

            // Trigger the modal manually using Bootstrap's JS API
            const modal = new window.bootstrap.Modal(modalRef.current);
            modal.show();
        } else {
            toast.error('Invalid Credentials');
        }
    };

    const verifyOTP = async () => {
        const response = await axios.post('http://localhost:3000/verify-2fa', {
            token: OTP
        });
        console.log('response', response);
        if (OTP === '1234') {
            toast.success('OTP Verified!');
        } else {
            toast.error('Invalid OTP');
        }
    };

    return (
        <div className="container-fluid w-50 rounded-3 border border-success border-2 p-5 mt-4">
            <form onSubmit={submitHandler}>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">
                        User Name & Email
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="username"
                        onChange={(e) => setUsername(e.target.value)}
                        value={username}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="exampleInputPassword1"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-success">
                    Submit
                </button>
            </form>

            {/* Modal */}
            <div
                className="modal fade"
                id="exampleModal"
                tabIndex="-1"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
                ref={modalRef}
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">
                                Two-Factor Authentication
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body d-flex flex-column align-items-center justify-content-center">
                            <OTPInput
                                value={OTP}
                                onChange={setOTP}
                                autoFocus
                                OTPLength={6}
                                otpType="number"
                                disabled={false}
                                inputStyles={{
                                    width: '3rem',
                                    height: '3rem',
                                    margin: '0 0.5rem',
                                    fontSize: '1.5rem',
                                    borderRadius: 4,
                                    border: '1px solid #ced4da',
                                    textAlign: 'center'
                                }}
                            />
                        </div>
                        <div className="modal-footer justify-content-between">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                            <button type="button" className="btn btn-primary" onClick={verifyOTP}>
                                Verify OTP
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
