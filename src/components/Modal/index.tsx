import React from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode
    onConfirm?: () => void;
    showConfirmButton?: boolean;
    confirmText?: string; 
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, onConfirm, showConfirmButton = false, confirmText = 'Confirm' }) => {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md transform transition-all scale-100 opacity-100">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="text-gray-300 hover:text-gray-700 text-2xl font-bold"> &times; </button>
                </div>
                <div className="text-gray-700 mb-6">
                    {children}
                </div>
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-400"
                    >
                        Close
                    </button>
                    {
                        showConfirmButton && (
                            <button
                                onClick={() => { onConfirm?.(); onClose() }}
                                className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                {confirmText}
                            </button>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Modal;