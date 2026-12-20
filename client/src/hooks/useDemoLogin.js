import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errorText } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { DEMO } from "../constants.js";

// One-click demo accounts for judges
export default function useDemoLogin() {
  const [loading, setLoading] = useState(null);
  const { signIn } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const demo = async (role) => {
    setLoading(role);
    try {
      const { data } = await api.post("/auth/login", DEMO[role]);
      signIn(data);
      navigate(role === "employer" ? "/employer" : "/gigs");
    } catch (err) {
      toast(errorText(err), "error");
    } finally {
      setLoading(null);
    }
  };

  return { demo, loading };
}
