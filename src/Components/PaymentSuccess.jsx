import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ExamHall from "../assets/ExamHall.jpg";
import BackButton from "./BackButton";
import ProfileMenu from "./ProfileMenu";

export default function PaymentSuccess() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div className="relative min-h-screen overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${ExamHall})` }}
            ></div>
            <div className="absolute inset-0 bg-brandColorOne/80 backdrop-blur-[2px]"></div>
            <div className="relative z-30 flex items-center justify-between px-6 py-4 border-b border-white/20 bg-white/10 backdrop-blur-md">
                <BackButton />
                <ProfileMenu variant="light" />
            </div>
            <div className="relative z-20 flex items-center justify-center px-4 py-12">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 p-8 shadow-xl shadow-black/50 text-center max-w-md w-full justify-center items-center mt-32">

                    <h2 className="text-3xl font-bold text-green-600 mb-4">
                        Payment Successful 🎉
                    </h2>

                    <p className="text-gray-600 mb-6">
                        Your payment has been processed successfully.
                    </p>

                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => navigate("/")}
                            className="bg-brandColorThree hover:bg-brandColorFour cursor-pointer text-white px-6 py-3 rounded-lg transition"
                        >
                            Go to Home
                        </button>

                        <button
                            onClick={() =>
                                navigate("/exam-detailed-report")
                            }
                            className="bg-brandColorThree hover:bg-brandColorFour cursor-pointer text-white px-6 py-3 rounded-lg transition"
                        >
                            Detailed Analytics
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}