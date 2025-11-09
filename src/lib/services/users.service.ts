import { client } from "../http/client";
import { User } from "@/src/types/user";

export const UsersService = {
  create(payload: Omit<User, "_id">) {
    return client.post("/users", payload);
  },

  getAll() {
    return client.get<User[]>("/users");
  },

  getUpcomingBirthdays() {
    return client.get<User[]>("/users/upcoming");
  },

  delete(id: string) {
    return client.delete(`/users/${id}`);
  },

  update(id: string, payload: Partial<User>) {
    return client.put(`/users/${id}`, payload);
  },
};
