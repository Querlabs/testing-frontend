'use client'
import { createContext, useContext, useState } from "react";
import axios from 'axios'
const NeedsContext = createContext();
// import { useRouter } from "next/navigation";
export const NeedsProvider = ({ children }) => {

    const [Loading, setLoading] = useState(false)
    const [resumeLoading, setResumeLoading] = useState(false)
    const [JdLoading, setJdLoading] = useState(false)
    const [ProfileLoading, setProfileLoading] = useState(false)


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
            setResumeLoading(true)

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
            setResumeLoading(false)

        }
    };


    const getUserResumesStored = async () => {
        try {
            setResumeLoading(true)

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
            setResumeLoading(false)
        }
    };



    const deleteUserResume = async (resumeId) => {
        try {
            setResumeLoading(true)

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
            setResumeLoading(false)
        }
    };


    const uploadJD = async (title, jd_text) => {
        try {
            setJdLoading(true)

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
            setJdLoading(false)

        }
    };


    const getUserJDsStored = async () => {
        try {
            setJdLoading(true)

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
            setJdLoading(false)

        }
    };


    const deleteUserJD = async (jdId) => {
        try {
            setJdLoading(true)


            const response = await axios.delete(
                "/api/job-descriptions",
                {
                    data: { jdId },
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setJds((prev) =>
                    prev.filter((jd) => jd._id !== jdId)
                );
            }

            return response.data;

        } catch (error) {
            console.error("Delete JD Error:", error);

            throw (
                error.response?.data || {
                    success: false,
                    message: "Something went wrong while deleting JD",
                }
            );

        } finally {
            setJdLoading(false)

        }
    };

    const getProfessionalProfiles = async () => {
        setProfileLoading(true)
        try {
            const response = await axios.get(
            `/api/professional-profiles`,
            {
                withCredentials: true,
            }
            );
            setProfileLoading(false)

            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    };

    const saveProfessionalProfiles = async (professionalProfiles) => {
        setProfileLoading(true)
        try {
            const response = await axios.post(
            `/api/professional-profiles`,
            { professionalProfiles },
            {
                withCredentials: true,
            }
            );
            setProfileLoading(false)
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    };

    const deleteProfessionalProfiles = async () => {
        try {
            setProfileLoading(true)
            const response = await axios.delete(
            `/api/professional-profiles`,
            {
                withCredentials: true,
            }
            );
            setProfileLoading(false)
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    };

    const startInterview = async ({resumeId, simulationId}) => {
        // const router = useRouter();

        try {
            // if (!selectedResume) {
            //     return;
            // }

           const response = await axios.post(
            `/api/interviews/start`,
            {
                resumeId,
                simulationId,
            },
            {
                withCredentials: true,
            }
            );

            if (response.data.success) {
                const {
                    candidateId,
                    preintelResumeId,
                    preintelJdId,
                    preintelExperienceId,
                    informationGathering
                } = response.data.data;

                return {
                    success : true,
                    candidateId,
                    preintelResumeId,
                    preintelJdId,
                    preintelExperienceId,
                    informationGathering
                }

            }
        } catch (error) {
            console.error(
            "Start Interview Error:",
            error.response?.data || error
            );
        }
    };


    return (
        <NeedsContext.Provider value={{startInterview, resumeLoading, JdLoading, ProfileLoading,deleteProfessionalProfiles,saveProfessionalProfiles,getProfessionalProfiles,deleteUserJD, deleteUserResume, Loading,resumesStored, resumes,getUserResumes, uploadResume, getUserResumesStored, uploadJD, getUserJDsStored}}>
        {children}
        </NeedsContext.Provider>
    );
}


export const useNeeds = () => {
  return useContext(NeedsContext);
};
