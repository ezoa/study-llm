import { create } from "zustand";

interface Agency {
  id: number;
  title: string;
  description: string;
  email: string;
  contact: string;
  isActive: boolean;
  enable: boolean;
  establismentDate: string;
  createdAt: string;
  updatedAt: string;
}

interface UserInfo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  userType: string;
  agency: Agency;
  adminAgency: boolean;
  enable: boolean;
  lastConnexion: string;
  createdAt: string;
  updatedAt: string;
}

interface Comment {
  id: string;
  message: string;
  property: any;
  userInfo: UserInfo;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CommentsState {
  comments: Comment[];
  isLoading: boolean;
  error: string | null;
  sortBy: string;
  setComments: (comments: Comment[]) => void;
  addComment: (comment: Comment) => void;
  deleteComment: (id: string) => void;
  setSortBy: (sort: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  hasUserCommented: (userId: number) => boolean;
}

export const useCommentsStore = create<CommentsState>((set, get) => ({
  comments: [],
  isLoading: false,
  error: null,
  sortBy: "newest",

  setComments: (comments) => set({ comments }),
  addComment: (comment) =>
    set((state) => ({
      comments: [comment, ...state.comments],
    })),
  deleteComment: (id: string) =>
    set((state) => ({
      comments: state.comments.filter((comment) => comment.id !== id),
    })),
  setSortBy: (sortBy) => set({ sortBy }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  hasUserCommented: (userId: number) => {
    // return get().comments.some((comment) => comment.userInfo.id === userId);
    return false;
  },
}));
