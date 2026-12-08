"use client";

import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";
import {
  STUDY_PROFILE_COOKIE,
  serializeStudyProfile,
  type StudyProfile,
} from "@/lib/study-profile/profile";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Guarda el curso elegido en una cookie y vuelve a pintar la página en el servidor. */
export function useSaveStudyProfile() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const save = useCallback(
    (profile: StudyProfile) => {
      document.cookie = `${STUDY_PROFILE_COOKIE}=${serializeStudyProfile(profile)}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
      startTransition(() => router.refresh());
    },
    [router],
  );

  return { save, pending };
}
