import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ params }) => {
    try {
        const { todo_id } = params
        const bson_id = EJSON.deserialize({$oid:todo_id})
        const deck = await db.collection("todos").findOne({_id:bson_id}) //all decks
        if (deck) {
            return {todo:EJSON.serialize(todo)}
        } else {
            error(404, 'Not found');
        }
    } catch {
        error(404, 'Not found');
    }
};