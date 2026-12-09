import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, locals }) => {
    try {
        if (ObjectId.isValid(params.id) === false) {
        console.log("id not valid")
        }
        // const bson_id = EJSON.deserialize({$oid:todo_id})
        const todo = await db.collection("todos").findOne({_id:new ObjectId(params.id),userId:locals.user!.id})
        if (todo) {
            console.log(todo)
            return {todo:EJSON.serialize(todo)}
        } else {
            redirect(303, '/404');
        }
    } catch {
        redirect(303, '/404');
    }
};