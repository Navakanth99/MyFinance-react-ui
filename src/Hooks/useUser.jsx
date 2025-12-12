import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import axiosConfig from "../util/axiosConfig";
import { APIT_ENDPOINTS } from "../util/apiEndpoints";

export const useUser = () => {
  const { user, setUser, clearUser } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      return;
    }

    let isMounted = true;
    const fetchUerInfo = async () => {
      try {
        const response = await axiosConfig.get(APIT_ENDPOINTS.GET_USER_INFO);

        if (isMounted && response.data) {
          setUser(response.data);
        }
      } catch (err) {
        console.log("Failed to fetch user info", err);
        if (isMounted) {
          clearUser();
          navigate("/login");
        }
      }
    };

    fetchUerInfo();
    return () => {
      isMounted = false;
    };
  }, [setUser, clearUser, navigate]);
};
