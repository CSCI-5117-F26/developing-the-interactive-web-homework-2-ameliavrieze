import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import type { Todo } from '#lib/types.ts';
import { form } from '$app/server';
import { ObjectId } from 'mongodb';

export const load: PageServerLoad = async ({ locals }) => {
    
	    const todos = await db.collection("todos")
		.find({ userId: locals.user!.id })
		.sort({ duedate: -1 })
		.toArray();
        console.dir(todos[0])
    return {todos:EJSON.serialize(todos)}
};

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
	    const contents = String(formData.get('contents') ?? '').trim();
        const duedate = String(formData.get('duedate') ?? '').trim();
        const category = String(formData.get('category') ?? '').trim();
        const result = await db.collection("todos").insertOne({
			_id: new ObjectId(params.id),
            userId: locals.user!.id,
			contents,
			duedate,
			category,
            done:false
		});
        return EJSON.serialize(result)
    },

    check: async ({ request, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await db.collection("todos").updateOne(
            { userId: locals.user!.id, "todos.id": id },
            { $set: { "todos.$.done": true } }
        );
    },
};