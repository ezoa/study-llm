"use client";
import { useEffect } from "react";
import useUserSessionStore from "@/store/useUserSessionStore";
import { IUserDto } from "@/types/user";

export default function ClientUserHydrator({ user }: { user: IUserDto | null }) {
  const setUser = useUserSessionStore((s) => s.setUser);
  useEffect(() => {
    setUser(user);
  }, [user, setUser]);
  return null;
} 