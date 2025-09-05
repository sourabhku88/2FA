import axios from 'axios';
import React, { useState } from 'react';

const Hader = () => {
    const [showModal, setShowModal] = useState(false);
    const [qrCodeUrl, setQrCodeUrl] = useState('');

    const handleEnable2FA = async () => {
        try {
            // Replace with your actual API call
            const response = await axios('http://localhost:3000/generate-2fa');
            if (!response) {
                throw new Error('Failed to enable 2FA');
            }

            // Assume API returns { qrCode: 'https://example.com/qr.png' }
            setQrCodeUrl(response.data.qrImageUrl);
            setShowModal(true);
            console.log('secret', response.data.secret);
        } catch (error) {
            console.error('Error enabling 2FA:', error);
            alert('Could not enable 2FA. Try again.');
        }
    };

    const closeModal = () => {
        setShowModal(false);
    };

    return (
        <div>
            <nav className="navbar navbar-light bg-light">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button
                        className="btn btn-primary"
                        onClick={handleEnable2FA}
                    >
                        Enable 2FA
                    </button>
                </div>
            </nav>

            {/* Modal */}
            {showModal && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Scan this QR Code</h5>
                                <button type="button" className="close" onClick={closeModal}>
                                    <span>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body text-center">
                                {qrCodeUrl ? (
                                    <img src={qrCodeUrl} alt="2FA QR Code" className="img-fluid" />
                                ) : (
                                    <p>Loading QR Code...</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Hader;
