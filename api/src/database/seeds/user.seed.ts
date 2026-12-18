interface SeedUser {
    nameEn?: string;
    nameKh?: string;
    username: string;
    email: string;
    password: string;
    isActive: boolean;
    isSuperUser: boolean | null;
    roles: string[];
}

export const users: SeedUser[] = [
    {
        nameEn: 'Admin',
        nameKh: 'អេដមីន',
        username: 'admin',
        email: 'admin@gmail.com',
        password: '123',
        isActive: true,
        isSuperUser: true,
        roles: [],
    },
    {
        nameEn: 'Sok Dara',
        nameKh: 'សុខ ដារ៉ា',
        username: 'sok.dara',
        email: 'sok.dara@gmail.com',
        password: '123',
        isActive: true,
        isSuperUser: null,
        roles: [
            'Operator',
        ],
    },
    {
        nameEn: 'Phall',
        nameKh: 'ផល',
        username: 'phall',
        email: 'phall@gmail.com',
        password: '123',
        isActive: true,
        isSuperUser: null,
        roles: [
            'Customer',
        ],
    },
];