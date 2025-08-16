import { mockUser } from "../utils/mockData";

export const mockApi = {
  getUser: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUser), 1000);
    });
  },
  updateUser: async (updatedData) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ ...mockUser, ...updatedData }), 1000);
    });
  },
};
