import { cookies } from "next/headers";
import { STUDY_PROFILE_COOKIE, parseStudyProfile, type StudyProfile } from "@/lib/study-profile/profile";

export async function getStudyProfile(): Promise<StudyProfile | null> {
  const store = await cookies();
  return parseStudyProfile(store.get(STUDY_PROFILE_COOKIE)?.value);
}
