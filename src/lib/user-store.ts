export type UserData = {
  fullName: string;
  gender: string;
  dob: string; // yyyy-mm-dd from input
  address: string;
  aadhaar: string;
  photoDataUrl: string;
};

const KEY = "digilocker_user_data";

export function saveUser(data: UserData) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(data));
}

export function loadUser(): UserData | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserData;
  } catch {
    return null;
  }
}
