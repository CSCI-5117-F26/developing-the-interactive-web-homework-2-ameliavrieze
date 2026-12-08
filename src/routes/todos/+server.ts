import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const PATCH: RequestHandler = async ({request, params}) => {
    const { todo_id } = params
    const { new_item } = await request.json();
    const update = {} as any
    if (new_item) {
        update['$push'] = {'todos': new_item}
    }
    const bson_id = EJSON.deserialize({$oid:todo_id})
    const result = await db.collection("todos").updateOne({_id:bson_id}, {
            // $set: { 'name': name },
    }) //all decks
    return new Response(EJSON.serialize(result));
};