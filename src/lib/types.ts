export interface Todo {
	id: string;
	userId: string; // better-auth user id
	contents: string;
	duedate: Date; 
    category: string;
    done: boolean;
}