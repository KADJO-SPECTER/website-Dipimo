import { QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,  // données fraîches 5 min
            gcTime: 1000 * 60 * 10, // cache conservé 10 min
            retry: 1,              // 1 retry en cas d'erreur
            refetchOnWindowFocus: false,          // pas de refetch au focus
        },
    },
});

export default queryClient;