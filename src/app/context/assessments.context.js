'use client'
import { createContext, useContext, useState, useRef } from "react";
import axios from 'axios'
const AssessmentContext = createContext();

export const AssessmentProvider = ({ children }) => {

    const [Loading, setLoading] = useState(false);
    const [LoadingMessage, setLoadingMessage] = useState("")
    const [CurrentQuestion, setCurrentQuestion] = useState({});
    const [prebuildAssessments, setPrebuildAssessments] = useState([]);
    const prebuildAssessmentRequest = useRef(null);
    const socketRef = useRef(null);
    const audioRef = useRef(null);
    const audioUrlRef = useRef(null);
    const [desclaimer, setDesclaimer] = useState(true);

    const openDesclaimer = async()=>{
        setDesclaimer(true);
    }

    const closeDesclaimer = async()=>{
        setDesclaimer(false);
    }

    const AddNewAssessment = async (newAssessement) => {
        setLoading(true)
        try {
            const response = await axios.post(
                "/api/custom-assessment",
                {
                    jd_text: newAssessement.jdAdded,
                    company: newAssessement.company,
                    role: newAssessement.role,
                    experience: newAssessement.experience,
                    type: newAssessement.type,
                    status: newAssessement.status,
                    resume: newAssessement.resume
                },
                {
                    withCredentials: true,
                }
            );
            console.log(response.data)
            setLoading(true)

            return response.data;

        } catch (error) {
            console.error("JD Analysis Error:", error);
            setLoading(true)

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while analyzing JD",
                }
            );
        }

        
    };

    const FetchPrebuildAssessment = async (forceRefresh = false) => {
        // Cache available hai toh API call skip karo.
        if (!forceRefresh && prebuildAssessments.length > 0) {
        return prebuildAssessments;
        }

        // Multiple simultaneous requests ko prevent karo.
        if (!forceRefresh && prebuildAssessmentRequest.current) {
            return prebuildAssessmentRequest.current;
        }

        setLoading(true);

        const request = (async () => {
            try {
                const response = await axios.get("/api/simulation", {
                    withCredentials: true,
                });

                const result = response.data;

                // API response ko context state mein cache karo.
                const templates = Array.isArray(result)
                    ? result
                    : Array.isArray(result?.data)
                        ? result.data
                        : Array.isArray(result?.templates)
                            ? result.templates
                            : [];

                setPrebuildAssessments(templates);

                return templates;
            } catch (error) {
                console.error("Simulation Error:", error);

                throw (
                    error.response?.data || {
                        success: false,
                        message: "Something went wrong while fetching simulations.",
                    }
                );
            } finally {
                setLoading(false);
                prebuildAssessmentRequest.current = null;
            }
        })();

        prebuildAssessmentRequest.current = request;

        return request;

        };

    const getAllCustomAssessments = async () => {
        setLoading(true);
        setLoadingMessage("Loading Assessments")
        try {
            const response = await axios.get(
                "/api/custom-assessment",
                {
                    withCredentials: true,
                }
            );

            setLoading(false);
            return response.data;

        } catch (error) {
            console.error(
                "Fetch Assessments Error:",
                error
            );
            setLoading(false);
            setLoadingMessage("")

            throw (
                error.response?.data || {
                    success: false,
                    message: "Failed to fetch assessments",
                }
            );
        }
    };

    const startInterviewAssessment = async (assessment_id) => {
        setLoading(true);
        setLoadingMessage("Starting Assessment")

        try {
            const response = await axios.post(
                `${process.env.NODE_ENV=='development' ? process.env.NEXT_PUBLIC_BACKEND_BASE_URL:process.env.NEXT_PUBLIC_BACKEND_PROD_URL }interview/start?assessment_id=${assessment_id}`,
                
                {
                    assessment_id
                }
                ,
                {
                    withCredentials: true,
                }
            );
            console.log("Interview session : - " ,response.data)
            setLoading(false);
            return response.data;

        } catch (error) {
            console.error(
                "Fetch Assessments Error:",
                error
            );
            setLoading(false);
            setLoadingMessage("")

            throw (
                error.response?.data || {
                    success: false,
                    message: "Failed to fetch assessments",
                }
            );
        }
    };

    const connectInterview = (interviewId) => {
        console.log("sdsd", process.env.SOCKET_MODE)
        if (
            socketRef.current &&
            (socketRef.current.readyState === WebSocket.OPEN ||
            socketRef.current.readyState === WebSocket.CONNECTING)
        ) {
            return socketRef.current;
        }
        const socket = new WebSocket(
            `${process.env.NEXT_PUBLIC_SOCKET_MODE=='development' ? process.env.NEXT_PUBLIC_BACKEND_BASE_URL_SOCKET:process.env.NEXT_PUBLIC_BACKEND_PROD_URL_SOCKET }interview/ws/${interviewId}`
        );
        socketRef.current = socket;
        socket.onopen = () => {
            console.log("WebSocket connected");
        };

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log(data.data.question)
            if (data.type === "question") {
                const question = data.data;

                setCurrentQuestion(question);
            }
            if (data.type === "greeting") {
                console.log("GREETING:", data.data.message);
                const question = data.data;

                setCurrentQuestion(question);
                return;
            }
        };

        socket.onerror = (error) => {
            console.error("WebSocket error:", error);
        };

        socket.onclose = () => {
            console.log("WebSocket disconnected");
        };

        return socket;
    };

    
    const sendAnswer = (answer) => {
        const socket = socketRef.current;

        if (!socket || socket.readyState !== WebSocket.OPEN) {
            console.error("WebSocket is not connected");
            return false;
        }

        if (!answer || !answer.trim()) {
            return false;
        }

        const payload = {
            type: "answer",
            content: answer.trim(),
        };

        socket.send(JSON.stringify(payload));

        console.log("Answer sent:", payload);

        return true;
    };


    const playQuestionAudio = async(questionText)=>{
        try{
            // Stop previous audio
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }

            // Release previous audio URL
            if (audioUrlRef.current) {
                URL.revokeObjectURL(audioUrlRef.current);
                audioUrlRef.current = null;
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_TTS_BASE_URL}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        text: questionText,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`TTS API failed: ${response.status}`);
            }

            const audioBlob = await response.blob();
            const audioUrl = URL.createObjectURL(audioBlob)
            audioUrlRef.current = audioUrl

            const audio = new Audio(audioUrl);
            audioRef.current = audio;

            await audio.play();

            console.log("Interviewer audio playing");

            audio.onended = () => {
                URL.revokeObjectURL(audioUrl);

                if (audioRef.current === audio) {
                    audioRef.current = null;
                    audioUrlRef.current = null;
                }
            };

        }catch(error){
            console.error("TTS Playback Error:", error);
        }
    }
    
    const startInterviewSession = (interviewId) => {
        return new Promise((resolve, reject) => {
            if (!interviewId) {
                reject(new Error("Interview ID is missing"));
                return;
            }

            // Existing socket already connected
            if (
                socketRef.current &&
                socketRef.current.readyState === WebSocket.OPEN
            ) {
                resolve(socketRef.current);
                return;
            }

            // Existing socket is still connecting
            if (
                socketRef.current &&
                socketRef.current.readyState === WebSocket.CONNECTING
            ) {
                const existingSocket = socketRef.current;

                const handleOpen = () => {
                    cleanup();
                    resolve(existingSocket);
                };

                const handleError = () => {
                    cleanup();
                    reject(new Error("WebSocket connection failed"));
                };

                const handleClose = () => {
                    cleanup();
                    reject(new Error("WebSocket closed before connecting"));
                };

                const cleanup = () => {
                    existingSocket.removeEventListener("open", handleOpen);
                    existingSocket.removeEventListener("error", handleError);
                    existingSocket.removeEventListener("close", handleClose);
                };

                existingSocket.addEventListener("open", handleOpen);
                existingSocket.addEventListener("error", handleError);
                existingSocket.addEventListener("close", handleClose);

                return;
            }

            try {
                const socketUrl =
                    `${process.env.NEXT_PUBLIC_SOCKET_MODE === "development"
                        ? process.env.NEXT_PUBLIC_BACKEND_BASE_URL_SOCKET
                        : process.env.NEXT_PUBLIC_BACKEND_PROD_URL_SOCKET
                    }preintel/session/${interviewId}`;

                const socket = new WebSocket(socketUrl);

                socketRef.current = socket;

                socket.onopen = () => {
                    console.log("WebSocket connected successfully");
                    resolve(socket);
                };

                socket.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);

                        console.log("Socket Event:", data);

                        if (data.type === "question") {
                            setCurrentQuestion({
                                question: data.content,
                                phase: data.phase,
                                phase_id: data.phase_id,
                            });

                            // TTS gets speech-optimized text
                            playQuestionAudio(data.speech_text || data.content);
                        }

                        if (data.type === "greeting") {
                            setCurrentQuestion({
                                message: data.data?.message || "",
                            });
                        }

                        if (data.type === "phase_started") {
                            console.log("Phase started:", data.phase);
                        }

                        if (data.type === "phase_completed") {
                            console.log("Phase completed:", data.phase);
                        }

                        if (data.type === "answer_received") {
                            console.log(data.message);
                        }

                        if (data.type === "error") {
                            console.error("Backend Socket Error:", data.message);
                        }

                        if (data.type === "interview_completed") {
                            console.log("Interview completed");
                        }

                    } catch (error) {
                        console.error("Socket message parsing error:", error);
                    }
                };

                socket.onerror = (error) => {
                    console.error("WebSocket error:", error);
                    reject(new Error("WebSocket connection failed"));
                };

                socket.onclose = (event) => {
                    console.log(
                        "WebSocket disconnected:",
                        event.code,
                        event.reason
                    );

                    if (socketRef.current === socket) {
                        socketRef.current = null;
                    }
                };

            } catch (error) {
                console.error("WebSocket initialization error:", error);
                reject(error);
            }
        });
    };

    const unlockAudio = async () => {
        try {
            const audio = new Audio();

            audio.src = "/audio-unlock.mp3";
            audio.volume = 0.01;

            await audio.play();

            audio.pause();
            audio.currentTime = 0;

            console.log("Audio unlocked successfully");
            return true;

        } catch (error) {
            console.error("Audio unlock failed:", error);
            return false;
        }
    };



    return (
        <AssessmentContext.Provider value={{closeDesclaimer,unlockAudio, desclaimer, startInterviewSession,sendAnswer, CurrentQuestion, connectInterview, startInterviewAssessment, Loading, AddNewAssessment, getAllCustomAssessments, LoadingMessage, prebuildAssessments,
FetchPrebuildAssessment,}}>
        {children}
        </AssessmentContext.Provider>
    );
}


export const useAssessment = () => {
  return useContext(AssessmentContext);
};