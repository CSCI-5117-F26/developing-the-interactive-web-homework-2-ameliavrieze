<script lang="ts">
	import { enhance } from '$app/forms';
    import type { PageProps } from './$types';

    let { form }: PageProps = $props();

</script>

<h1>Much Todo About Nothing</h1>
<h2>Login</h2>
<form method="POST" 
use:enhance={() => {
    return async ({ update }) => {
        await update({ reset: false });
    };
}}>
<input id="email" name="email" type="text" placeholder="email">
<input id="password" name="password" type="text" placeholder="password">
<button type="submit">Login</button>
</form>