import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/auth.server.js';
import type { Actions } from './$types';

// Only allow same-site relative paths
function safeRedirect(target: string | null): string {
	return target && target.startsWith('/') && !target.startsWith('//') ? target : '/';
}

export const actions: Actions = {
	login: async ({ request, url }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		if (!email || !password) {
			return fail(400, { email, message: 'Please enter your email and password.' });
		}

		try {
			// The sveltekitCookies plugin sets the session cookie on this response
			await auth.api.signInEmail({ body: { email, password }, headers: request.headers });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { email, message: 'Incorrect email or password.' });
			}
			console.error('Sign-in failed', error);
			return fail(500, { email, message: 'Something went wrong. Please try again.' });
		}

		redirect(303, '/todos');
	},
	signup:async ({ request }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		if (!email || !password) {
			return fail(400, { email, message: 'Please fill in every field.' });
		}
		if (password.length < 8) {
			return fail(400, { email, message: 'Password must be at least 8 characters.' });
		}

		try {
			// Creates the user and signs them in (better-auth autoSignIn defaults to true)
			await auth.api.signUpEmail({ body: { name:"", email, password }, headers: request.headers });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { email, message: error.message || 'Could not create account.' });
			}
			console.error('Sign-up failed', error);
			return fail(500, { email, message: 'Something went wrong. Please try again.' });
		}

		redirect(303, '/todos');
	}
};
