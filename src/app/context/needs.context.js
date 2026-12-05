'use client'
import { createContext, useContext, useState } from "react";
import axios from 'axios'
const NeedsContext = createContext();

export const NeedsProvider = ({ children }) => {

    const [Loading, setLoading] = useState(false)
    const [resumes, setResumes] = useState([])
    const [resumesStored, setResumesStored] = useState([])
    const [jds, setJds] = useState([])
    const getUserResumes = async () => {
        try {
            const response = await axios.get(
                "/api/user-resumes",
                {
                    withCredentials: true,
                }
            );
            console.log("resumes",response.data.resumes)
            setResumes(resumes=> response.data.resumes);
            return response.data;

        } catch (error) {
            console.error("Get User Resumes Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while fetching resumes",
                }
            );
        }
    };

    // UPLOAD RESUME
    const uploadResume = async (file) => {
        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("resume", file);

            const response = await axios.post(
                "/api/resumes",
                formData,
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                // Add newly uploaded resume to context
                setResumes((prev) => [
                    ...prev,
                    response.data.resume,
                ]);
            }

            return response.data.resume;

        } catch (error) {
            console.error("Upload Resume Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while uploading resume",
                }
            );

        } finally {
            setLoading(false);
        }
    };


    const getUserResumesStored = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "/api/resumes",
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setResumesStored(response.data.resumes || []);
            }

            return response.data;

        } catch (error) {
            console.error("Get User Resumes Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while fetching resumes",
                }
            );

        } finally {
            setLoading(false);
        }
    };



    const deleteUserResume = async (resumeId) => {
        try {
            setLoading(true);

            const response = await axios.delete(
                "/api/resumes",
                {
                    data: { resumeId },
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setResumes((prev) =>
                    prev.filter((resume) => resume._id !== resumeId)
                );
            }

            return response.data;

        } catch (error) {
            console.error("Delete Resume Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while deleting resume",
                }
            );

        } finally {
            setLoading(false);
        }
    };


    const uploadJD = async (title, jd_text) => {
        try {
            setLoading(true);

            const response = await axios.post(
                "/api/job-descriptions",
                {
                    title,
                    jd_text,
                },
                {
                    withCredentials: true,
                }
            );

            return response.data;

        } catch (error) {
            console.error("Upload JD Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while uploading JD",
                }
            );

        } finally {
            setLoading(false);
        }
    };


    const getUserJDsStored = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "/api/job-descriptions",
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setJds(response.data.jds || []);
            }

            return response.data;

        } catch (error) {
            console.error("Get User JDs Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while fetching JDs",
                }
            );

        } finally {
            setLoading(false);
        }
    };



    return (
        <NeedsContext.Provider value={{deleteUserResume, Loading,resumesStored, resumes,getUserResumes, uploadResume, getUserResumesStored, uploadJD, getUserJDsStored}}>
        {children}
        </NeedsContext.Provider>
    );
}


export const useNeeds = () => {
  return useContext(NeedsContext);
};
