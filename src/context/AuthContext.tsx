import React, {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { User } from "../types/types";

const mockUsers = [
  {
    username: "bahar",
    password: "1234",
  },
  {
    username: "bita",
    password: "1235",
  },
];

type TAuthContext = {
  user: User;
  setUser: Dispatch<SetStateAction<User>>;
  handleLogin: (user: User) => boolean;
};
const AuthContext = createContext<TAuthContext>({
  user: {
    username: "",
    password: "",
  },
  setUser: () => {},
  handleLogin: () => false,
});
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>({
    username: "",
    password: "",
  });

  const handleLogin = ({ username, password }: User) => {
    const findUser = mockUsers.find(
      (item) => item.username === username && item.password === password
    );
    console.log("find", findUser);
    if (!findUser) {
      return false;
    } else {
      setUser({ username: findUser.username, password: findUser.password });
      return true;
    }
  };
  console.log("user", user);
  return (
    <AuthContext.Provider value={{ user, setUser, handleLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);
