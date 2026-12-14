import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import type { Todo } from '#lib/types.ts';
import { form } from '$app/server';
import { ObjectId } from 'mongodb';

export const load: PageServerLoad = async ({ locals, params }) => {
    
        const todos = await db.collection("todos")
        .find({ userId: locals.user!.id, done:true, category:params.category })
        .sort({ duedate: -1 })
        .toArray();
    return {todos:EJSON.serialize(todos)}
};

export const actions = {

    uncheck: async ({ request, locals }) => {
        const formData = await request.formData();
        const id = formData.get("id");
        console.log('Received form data:', Object.fromEntries(formData));
        console.log(locals.user!.id)
        console.log(id)
        const result=await db.collection("todos").updateOne(
            { _id: new ObjectId(id), userId: locals.user!.id},
            { $set: { done: false } }
        );
            console.log('Matched:', result.matchedCount, 'Modified:', result.modifiedCount);
        return EJSON.serialize(result)
    },
};
