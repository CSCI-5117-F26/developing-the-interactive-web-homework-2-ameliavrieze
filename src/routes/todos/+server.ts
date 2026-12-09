// import { error, fail } from '@sveltejs/kit';
// import type { RequestHandler } from './$types';
// import {db, EJSON} from '#lib/mongo.server.ts'

// export const PATCH: RequestHandler = async ({request, locals}) => {
//     const formData = await request.json();
//     const id = String(formData.get('id') ?? '').trim();
// 	const contents = String(formData.get('contents') ?? '').trim();
//     const duedate = String(formData.get('duedate') ?? '').trim();
//     const category = String(formData.get('category') ?? '').trim();
//     const result = await db.collection("todos").insertOne({
//             id,
// 			userId: locals.user!.id,
// 			contents,
// 			duedate,
// 			category,
//             done:false
// 		});
//     return new Response(EJSON.serialize(result));
    // const { new_item } = await request.json();
    // const update = {} as any
    // if (new_item) {
    //     update['$push'] = {'todos': new_item}
    // }
    // // const bson_id = EJSON.deserialize({$oid:new_item._id})
    // // const result = await db.collection("todos").updateOne({_id:bson_id}, {
    // //         $set: { 'name': name },
    // // })
    // return new Response(EJSON.serialize(result));
// };