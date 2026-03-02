import { useQuery } from "@tanstack/react-query";
import type { JobPortfolio } from "../backend.d";
import { useActor } from "./useActor";

export function useGetJobPortfolio() {
  const { actor, isFetching } = useActor();

  return useQuery<JobPortfolio>({
    queryKey: ["jobPortfolio"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getJobPortfolio();
    },
    enabled: !!actor && !isFetching,
  });
}
