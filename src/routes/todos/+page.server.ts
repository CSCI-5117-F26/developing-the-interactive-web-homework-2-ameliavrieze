import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ }) => {
	const todos = await db.collection("todos").find() //all todos
    
    return {decks:EJSON.serialize(await todos.toArray())}
};