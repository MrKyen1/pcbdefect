import { BASE_URL, UserInformationTable } from "@/lib/constants";
import { TUserInfo } from "@/lib/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Store = {
  userInfo: TUserInfo | null;
  signIn: (code: string, password: string) => Promise<boolean>;
  signOut: () => void;
};

export const useUserInfoStore = create<Store>()(
  persist(
    (set, get) => ({
      userInfo: null,
      signIn: async (code: string, password: string) => {
        const response = await fetch(`${BASE_URL}/query/select`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: `select * from ${UserInformationTable} a left join User_Control b on a.Code = b.Code where a.Code = '${code}' and b.PCBDefect_Issue = '1'`,
            db: `userinformation`,
          }),
        });

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const user = await response.json();

        if (user.length && user[0].Password.trim() === password.trim()) {
          set(() => ({
            userInfo: {
              isLogin: true,
              code,
              fullName: user[0].FullName.trim(),
              dept: user[0].Dept.trim(),
              factory: user[0].Factory.trim(),
              levelGrade: user[0].LevelGrade,
            },
          }));
          return true;
        }

        set(() => ({
          userInfo: null,
        }));

        return false;
      },
      signOut: () => {
        set(() => ({
          userInfo: null,
        }));
      },
    }),
    {
      name: "userInfo",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
