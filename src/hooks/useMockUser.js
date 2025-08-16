import { useState, useEffect } from "react";
import { mockApi } from "../services/mockApi";

const useMockUser = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await mockApi.getUser();
      setUser(userData);
      setIsLoading(false);
    };

    fetchUser();
  }, []);

  const updateUser = async (updatedData) => {
    const updatedUser = await mockApi.updateUser(updatedData);
    setUser(updatedUser);
  };

  return { user, isLoading, updateUser };
};

export default useMockUser;
