import { useState, useEffect, useRef } from "react";
import { Send, ArrowLeft, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoadingScreen from "./LoadingScreen";
import ProfileMenu from "./ProfileMenu";
import { getProfile } from "../apis/authApi";

function ChatSystem({ mode, onStartExam, onBack }) {
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [step, setStep] = useState("menu");
    const [selectedOption, setSelectedOption] = useState(null);
    const [chatFormData, setChatFormData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [redirectInfo, setRedirectInfo] = useState(null);
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const examOptionsByClass = {
        "10th": [
            "Polytechnic (Diploma Engineering)",
            "ITI (Industrial Training Institute)",
            "State Board Intermediate (MPC / BiPC / Commerce / Arts)",
            "NDA (after completing 12th)"
        ],
        "Intermediate": [
            "JEE Mains",
            "JEE Advanced",
            "NEET",
            "EAMCET",
            "CUET",
            "NDA",
            "CLAT"
        ],
        "Graduation": [
            "UPSC (Civil Services)",
            "SSC CGL",
            "Bank Exams (IBPS, SBI PO/Clerk)",
            "GATE",
            "CAT (MBA)",
            "GRE (Abroad Studies)",
            "State PSC"
        ],
        "Post Graduation": [
            "UPSC",
            "NET / JRF",
            "PhD Entrance Exams",
            "Senior Government Jobs",
            "Research Positions"
        ]
    };

    const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedUser");
    navigate("/login");
};

    useEffect(() => {
    const validateUser = async () => {
        try {
            const user = await getProfile();

            localStorage.setItem("loggedUser", JSON.stringify(user));

        } catch (err) {
            localStorage.removeItem("token");
            localStorage.removeItem("loggedUser");
            navigate("/login");
        }
    };

    validateUser();
}, [navigate]);


    useEffect(() => {
        setMessages([
            {
                type: "bot",
                content:
                    "Hello!👋 I'm Artha, your AI mentor.\n\n What are you looking for today?\n\n1️⃣ Writing Career Readiness Test\n2️⃣ Writing Mock tests\n3️⃣ Call for Career guidance\n4️⃣ Call for Wellness Support",
            },
        ]);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        if (isLoading && redirectInfo) {
            const timer = setTimeout(() => {
                navigate(redirectInfo.path, { state: redirectInfo.data });
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [isLoading, redirectInfo, navigate]);

    const askNextQuestion = (option, currentData) => {
        const token = localStorage.getItem("token");
const loggedUser = token
    ? JSON.parse(localStorage.getItem("loggedUser") || "{}")
    : null;

        const enrichedData = {
            ...currentData,
            fullName: currentData.fullName || loggedUser.fullName || "",
            mobile: currentData.mobile || loggedUser.mobile || "",
        };

        const streamOptions = {
            "B.Tech": ["CSE", "ECE", "EEE", "Mechanical", "Civil"],
            "Degree": ["BSc", "BCom", "BA", "BBA"],
            "Diploma": ["Polytechnic CSE", "Polytechnic ECE", "Mechanical"],
        };

        const interestOptions = {
            CSE: ["IT Jobs", "Software Development", "Cyber Security"],
            ECE: ["Core Jobs", "IT Jobs", "Govt Jobs"],
            EEE: ["Core Jobs", "Govt Jobs"],
            Mechanical: ["Core Jobs", "Govt Jobs", "Business"],
            Civil: ["Core Jobs", "Govt Jobs"],
            BSc: ["IT Jobs", "Non-IT Jobs", "Higher Studies"],
            BCom: ["Bank Jobs", "Govt Jobs", "Business"],
            BA: ["Govt Jobs", "Teaching"],
            BBA: ["Business", "MBA", "Corporate Jobs"],
        };

        if (option === "1") {
            if (!enrichedData.classGrade) {
                botMessage(
                    "Select your Current Class:\n\n1️⃣ 10th\n2️⃣ Intermediate\n3️⃣ Graduation\n4️⃣ Post Graduation\n\nEnter only option number (1-4)"
                );
                setStep("classGrade");
            } else if (!enrichedData.exam) {

                const exams = examOptionsByClass[enrichedData.classGrade] || [];

                const examMessage = exams
                    .map((exam, index) => `${index + 1}️⃣ ${exam}`)
                    .join("\n");

                botMessage(
                    `Select Target Exam:\n\n${examMessage}\n\nEnter only option number`
                );

                setStep("exam");
            } else {
                finishForm(option, enrichedData);
            }
        }

        if (option === "2") {
            if (!enrichedData.classGrade) {
                botMessage(
                    "Select your Current Class:\n\n1️⃣ 10th\n2️⃣ Intermediate\n3️⃣ Graduation\n4️⃣ Post Graduation\n\nEnter only option number (1-4)"
                );
                setStep("classGrade");
            } else if (!enrichedData.exam) {

                const exams = examOptionsByClass[enrichedData.classGrade] || [];

                const examMessage = exams
                    .map((exam, index) => `${index + 1}️⃣ ${exam}`)
                    .join("\n");

                botMessage(
                    `Select Target Exam:\n\n${examMessage}\n\nEnter only option number`
                );

                setStep("exam");
            } else {
                finishForm(option, enrichedData);
            }
        }

        if (option === "3") {
            if (!enrichedData.degree) {
                botMessage(
                    "Select your Degree:\n\n1️⃣ B.Tech\n2️⃣ Degree\n3️⃣ Diploma\n\nEnter only option number (1-3)"
                );
                setStep("degree");
            } else if (!enrichedData.stream) {
                const streams = streamOptions[enrichedData.degree] || [];

                const streamMessage = streams
                    .map((stream, index) => `${index + 1}️⃣ ${stream}`)
                    .join("\n");

                botMessage(
                    `Select your Stream:\n\n${streamMessage}\n\nEnter only option number`
                );
                setStep("stream");
            } else if (!enrichedData.interest) {
                const interests = interestOptions[enrichedData.stream] || [];

                const interestMessage = interests
                    .map((interest, index) => `${index + 1}️⃣ ${interest}`)
                    .join("\n");

                botMessage(
                    `Select your Interest:\n\n${interestMessage}\n\nEnter only option number`
                );
                setStep("interest");
            } else if (!enrichedData.time) {
                botMessage(
                    "Select Preferred Time:\n\n1️⃣ Morning (9AM - 12PM)\n2️⃣ Afternoon (12PM - 4PM)\n3️⃣ Evening (4PM - 8PM)\n\nEnter only option number (1-3)"
                );
                setStep("time");
            } else if (!enrichedData.purpose) {
                botMessage("What would you like to discuss?");
                setStep("purpose");
            } else {
                finishForm(option, enrichedData);
            }
        }

        if (option === "4") {
            if (!enrichedData.degree) {
                botMessage(
                    "Select your Degree:\n\n1️⃣ B.Tech\n2️⃣ Degree\n3️⃣ Diploma\n\nEnter only option number (1-3)"
                );
                setStep("degree");
            } else if (!enrichedData.stream) {
                const streams = streamOptions[enrichedData.degree] || [];

                const streamMessage = streams
                    .map((stream, index) => `${index + 1}️⃣ ${stream}`)
                    .join("\n");

                botMessage(
                    `Select your Stream:\n\n${streamMessage}\n\nEnter only option number`
                );
                setStep("stream");
            } else if (!enrichedData.interest) {
                const interests = interestOptions[enrichedData.stream] || [];

                const interestMessage = interests
                    .map((interest, index) => `${index + 1}️⃣ ${interest}`)
                    .join("\n");

                botMessage(
                    `Select your Interest:\n\n${interestMessage}\n\nEnter only option number`
                );
                setStep("interest");
            } else if (!enrichedData.time) {
                botMessage(
                    "Select Preferred Time:\n\n1️⃣ Morning (9AM - 12PM)\n2️⃣ Afternoon (12PM - 4PM)\n3️⃣ Evening (4PM - 8PM)\n\nEnter only option number (1-3)"
                );
                setStep("time");
            } else if (!enrichedData.purpose) {
                botMessage("What would you like to discuss?");
                setStep("purpose");
            } else {
                finishForm(option, enrichedData);
            }
        }
    };

    const finishForm = (option, data) => {
        setMessages((prev) => [
            ...prev,
            {
                type: "bot",
                content: (
                    <div>
                        <p className="mb-2">✅ Thank you <strong>{data.fullName}</strong>!</p>
                        <p className="mt-3 text-sm text-gray-500">
                            Redirecting you now...
                        </p>
                    </div>
                ),
            },
        ]);

        let path = "";
        if (option === "1") path = "/form1";
        if (option === "2") path = "/form2";
        if (option === "3") path = "/form3";
        if (option === "4") path = "/form4";

        navigate("/loading", {
            state: { redirectPath: path, formData: data }
        });
    };

    const botMessage = (text) => {
        setMessages((prev) => [...prev, { type: "bot", content: text }]);
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userInput = inputValue.trim();
        setMessages((prev) => [...prev, { type: "user", content: userInput }]);

        if (step === "menu") {
            if (["1", "2", "3", "4"].includes(userInput)) {
                setSelectedOption(userInput);
                const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
                setChatFormData({
                    fullName: loggedUser.fullName || "",
                    mobile: loggedUser.mobile || ""
                });
                askNextQuestion(userInput, {
                    fullName: loggedUser.fullName || "",
                    mobile: loggedUser.mobile || ""
                });
            } else {
                botMessage("Please enter only 1, 2, 3 or 4.");
                setInputValue("");
                return;
            }
        } else {
            let value = userInput;

            if (step === "exam") {

                const exams = examOptionsByClass[chatFormData.classGrade] || [];
                const selectedIndex = parseInt(userInput) - 1;

                if (selectedIndex < 0 || selectedIndex >= exams.length) {
                    botMessage("❌ Please enter a valid option number");
                    setInputValue("");
                    return;
                }

                value = exams[selectedIndex];
            }

            if (step === "language") {
                const languageOptions = {
                    "1": "English",
                    "2": "Telugu",
                    "3": "Hindi"
                };

                if (!languageOptions[userInput]) {
                    botMessage("❌ Please enter a valid option (1-3)");
                    setInputValue("");
                    return;
                }

                value = languageOptions[userInput];
            }

            if (step === "classGrade") {
                const classOptions = {
                    "1": "10th",
                    "2": "Intermediate",
                    "3": "Graduation",
                    "4": "Post Graduation"
                };

                if (!classOptions[userInput]) {
                    botMessage("❌ Please enter a valid option (1-4)");
                    setInputValue("");
                    return;
                }

                value = classOptions[userInput];
            }

            if (step === "degree") {
                const degreeOptions = {
                    "1": "B.Tech",
                    "2": "Degree",
                    "3": "Diploma"
                };

                if (!degreeOptions[userInput]) {
                    botMessage("❌ Please enter a valid option (1-3)");
                    setInputValue("");
                    return;
                }

                value = degreeOptions[userInput];
            }

            if (step === "stream") {
                const streamOptions = {
                    "B.Tech": ["CSE", "ECE", "EEE", "Mechanical", "Civil"],
                    "Degree": ["BSc", "BCom", "BA", "BBA"],
                    "Diploma": ["Polytechnic CSE", "Polytechnic ECE", "Mechanical"],
                };

                const streams = streamOptions[chatFormData.degree] || [];

                const selectedIndex = parseInt(userInput) - 1;

                if (selectedIndex < 0 || selectedIndex >= streams.length) {
                    botMessage("❌ Please enter a valid option number");
                    setInputValue("");
                    return;
                }

                value = streams[selectedIndex];
            }

            if (step === "interest") {
                const interestOptions = {
                    CSE: ["IT Jobs", "Software Development", "Cyber Security"],
                    ECE: ["Core Jobs", "IT Jobs", "Govt Jobs"],
                    EEE: ["Core Jobs", "Govt Jobs"],
                    Mechanical: ["Core Jobs", "Govt Jobs", "Business"],
                    Civil: ["Core Jobs", "Govt Jobs"],
                    BSc: ["IT Jobs", "Non-IT Jobs", "Higher Studies"],
                    BCom: ["Bank Jobs", "Govt Jobs", "Business"],
                    BA: ["Govt Jobs", "Teaching"],
                    BBA: ["Business", "MBA", "Corporate Jobs"],
                };

                const interests = interestOptions[chatFormData.stream] || [];

                const selectedIndex = parseInt(userInput) - 1;

                if (selectedIndex < 0 || selectedIndex >= interests.length) {
                    botMessage("❌ Please enter a valid option number");
                    setInputValue("");
                    return;
                }

                value = interests[selectedIndex];
            }
            if (step === "time") {
                const timeOptions = {
                    "1": "Morning (9AM - 12PM)",
                    "2": "Afternoon (12PM - 4PM)",
                    "3": "Evening (4PM - 8PM)"
                };

                if (!timeOptions[userInput]) {
                    botMessage("❌ Please enter a valid option (1-3)");
                    setInputValue("");
                    return;
                }

                value = timeOptions[userInput];
            }
            if (step === "fullName") {
                value = userInput
                    .toLowerCase()
                    .split(" ")
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ");
            }

            const updatedData = { ...chatFormData, [step]: value };
            setChatFormData(updatedData);
            askNextQuestion(selectedOption, updatedData);
        }

        setInputValue("");
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <div className="flex flex-col h-screen bg-gray-100">
            <div className="bg-brandColorOne text-white px-6 py-4 flex justify-between shadow-md">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate("/")}
                        className="p-2 rounded-full transition duration-200 bg-white text-brandColorThree hover cursor-pointer">
                        <ArrowLeft size={22} />
                    </button>
                    <h2 className="text-xl font-semibold">Chat with Artha</h2>
                </div>


                <ProfileMenu variant="dark" />
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                {messages.map((msg, i) => {
                    const isWelcomeMessage = i === 0 && msg.type === "bot";
                    return (
                        <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                            <div
                                className={`
                                    ${isWelcomeMessage ? "max-w-2xl px-6 py-6 text-base" : "max-w-xl px-5 py-4 text-sm"}
                                    rounded-2xl whitespace-pre-line shadow
                                    ${msg.type === "user"
                                        ? "bg-brandColorOne text-white rounded-br-none"
                                        : "bg-gray-200 text-gray-800 rounded-bl-none"}
                                `}
                            >
                                {msg.content}
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            <div className="bg-white p-4 flex gap-3">
                <input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    className="flex-1
                                border
                                border-gray-500
                                rounded-xl
                                px-4 py-2
                                outline-none
                                focus:border
                                focus:border-brandColorThree
                                transition-all duration-200"
                    placeholder="Type your answer..."
                />

                <button
                    onClick={handleSend}
                    className="bg-brandColorThree text-white px-4 rounded-xl cursor-pointer"
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}

export default ChatSystem;