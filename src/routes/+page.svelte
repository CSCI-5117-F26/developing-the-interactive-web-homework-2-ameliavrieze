<script lang="ts">
	import { enhance } from '$app/forms';
    import { page } from '$app/state';
    import type { PageProps } from './$types';

    let mode=$state()

    let { form }: PageProps = $props();

    function login() {
        mode="login"
    }
    function signup() {
        mode="signup"
    }

</script>

<h1>Much Todo About Nothing</h1>


<button onclick={login}>Login</button>
<button onclick={signup}>Signup</button>

{#if mode=="login"}
    <h2>Login</h2>
    <form method="POST" action="?/login"
    use:enhance={() => {
        return async ({ update }) => {
            await update({ reset: false });
        };
    }}>
    {#if form?.message}
        <p role="alert">{form.message}</p>
    {/if}
        <input id="email" name="email" type="text" placeholder="email" value={form?.email ?? ''}>
        <input id="password" name="password" type="text" placeholder="password">
        <button type="submit">Login</button>
    </form>
{/if}
{#if mode=="signup"}
    <h2>Sign up</h2>
    <form method="POST" action="?/signup"
        use:enhance={() => {
            return async ({ update }) => {
                await update({ reset: false });
            };
        }}>
        {#if form?.message}
            <p role="alert">{form.message}</p>
        {/if}
        <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            autocomplete="email"
            inputmode="email"
            required
            value={form?.email ?? ''}
        />
        <input
            id="password"
            name="password"
            placeholder="Password"
            minlength="8"
            maxlength="128"
            required
        />
        <button type="submit">Signup</button>
    </form>
{/if}