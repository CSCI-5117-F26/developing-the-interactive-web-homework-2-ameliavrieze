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

export const actions = {
    edit: async ({request, params, locals}) =>{
        const formData = await request.formData();
	    const contents = String(formData.get('contents') ?? '').trim();
        const category = String(formData.get('category') ?? '').trim();
        const result = await db.collection("todos").findOneAndUpdate({
			_id: new ObjectId(params.id), userId: locals.user!.id,},
        {$set: { 'contents': contents, 'category': category }}, {returnDocument: 'after'});
        console.log(result)
        return EJSON.serialize(result)
    },
    check: async ({ request, params, locals }) => {
        const result=await db.collection("todos").updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id},
            { $set: { done: true } }
        );
            console.log('Matched:', result.matchedCount, 'Modified:', result.modifiedCount);
        return EJSON.serialize(result)
    },
};