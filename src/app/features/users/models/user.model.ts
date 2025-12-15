export interface User {
id: string;
firstName: string;
lastName: string;
email: string;
role: UserRole;
isActive: boolean;
createdAt: Date;
}


export enum UserRole {
ADMIN = 'ADMIN',
USER = 'USER'
}