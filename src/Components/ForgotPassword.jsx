import React, { useState } from "react";
import { Link } from "react-router-dom";
import ExamHall from "../assets/ExamHall.jpg";

export default function ForgotPassword() {
    const [phone, setPhone] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState("");

    const validatePhone = (number) => /^[0-9]{10}$/.test(number);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validatePhone(phone)) {
            setError("Phone number must be exactly 10 digits");
            return;
        }

        console.log("Reset requested for:", phone);
        setError("");
        setIsSubmitted(true);
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${ExamHall})` }}
            ></div>
            <div className="absolute inset-0 bg-brandColorOne/80 backdrop-blur-[2px]"></div>
            <div className="relative z-20 w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 p-8 shadow-xl shadow-black/50 space-y-5">

                {!isSubmitted ? (
                    <>
                        <h2 className="text-2xl font-bold text-center text-gray-800">
                            Forgot Password
                        </h2>

                        <p className="text-sm text-gray-500 text-center">
                            Enter your phone number and we’ll send you an OTP.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Enter your phone number"
                                className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-brandColorThree transition"
                                value={phone}
                                onChange={(e) => {
                                    setPhone(e.target.value.replace(/\D/g, ""));
                                    setError("");
                                }}
                                maxLength="10"
                                required
                            />

                            {error && (
                                <p className="text-red-500 text-sm">{error}</p>
                            )}

                            <button
                                type="submit"
                                className="w-full py-3 rounded-lg font-semibold text-white transition bg-brandColorThree hover:bg-brandColorFour cursor-pointer"
                            >
                                Send OTP
                            </button>
                        </form>
                    </>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold text-center text-gray-800">
                            OTP Sent
                        </h2>

                        <p className="text-center text-gray-600 text-sm">
                            If an account exists for <b>{phone}</b>, you will receive an OTP shortly.
                        </p>

                        <div className="text-center mt-4">
                            <Link
                                to="/login"
                                className="text-brandColorThree font-semibold hover:underline"
                            >
                                Back to Login
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}