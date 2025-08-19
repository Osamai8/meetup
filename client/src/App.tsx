import { useState } from "react";
import Navbar from "./features/shared/components/Navbar";
import { ThemeProvider } from "./features/shared/components/ThemeProvider";
import { Toaster } from "./features/shared/components/ui/Toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { trpc } from "./trpc";
import { httpBatchLink } from "@trpc/react-query";
import { env } from "./lib/utils/env"
import { ExperienceList } from "@/features/experiences/components/ExperienceList";
import InfiniteScroll from "./features/shared/components/InfiniteScroll";

export function App() {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() => trpc.createClient({
    links: [
      httpBatchLink({
        url: env.VITE_SERVER_BASE_URL
      })
    ]
  }))
  return (
    <trpc.Provider queryClient={queryClient} client={trpcClient}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="dark" storageKey="advanced-react-theme">
          <Toaster />
          <div className="flex justify-center gap-8 pb-8">
            <Navbar />
            <div className="min-h-screen w-full max-w-2xl">
              <header className="mb-4 border-b border-neutral-200 p-4 dark:border-neutral-800">
                <h1 className="text-center text-xl font-bold">
                  Advanced Patterns React
                </h1>
                <p className="text-center text-sm text-neutral-500">
                  <b>
                    <span className="dark:text-primary-500">Cosden</span> Solutions
                  </b>
                </p>
              </header>
              <Experience />

              <div className="space-y-4 p-4">
                <img
                  src="/500w-logo.png"
                  alt="logo"
                  className="mx-auto h-24 w-24"
                />
                <div className="space-y-2">
                  <h1 className="text-center text-2xl font-semibold">
                    Welcome to the course!
                  </h1>
                  <p className="text-center text-lg text-neutral-500">
                    You're going to build a lot of great things here. Let's get
                    started!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ThemeProvider>
      </QueryClientProvider>
    </trpc.Provider>
  );
}

const Experience = () => {
  const experienceQuery = trpc.experiences.feed.useInfiniteQuery({}, {
    getNextPageParam: (lastPage) => lastPage.nextCursor
  });
  return (
    <InfiniteScroll onLoadMore={experienceQuery.fetchNextPage}    >
      <ExperienceList
        experiences={experienceQuery.data?.pages.flatMap((page) => page.experiences) || []}
        isLoading={experienceQuery.isLoading || experienceQuery.isFetchingNextPage}
      />
    </InfiniteScroll>
  )
}
