export const RedisCacheKeys = {
    USER: {
        DETAIL: (id: number) => `user:detail:${id}`,
        SELECT: 'user:select',
    },
    LOCATION: {
        DETAIL: (id: number) => `location:detail:${id}`,
        SELECT: 'location:select',
    },
    STATION: {
        DETAIL: (id: number) => `station:detail:${id}`,
        SELECT: 'station:select',
    },
    OPERATOR: {
        DETAIL: (id: number) => `operator:detail:${id}`,
        SELECT: 'operator:select',
    },
}