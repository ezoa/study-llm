import { getUserInfos } from "@/service/user.service";
import { IUserDto } from "@/types/user";

export async function getUserSession(): Promise<IUserDto | null> {
  return await getUserInfos();
} 