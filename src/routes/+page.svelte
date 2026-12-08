<script lang="ts">
import type { PageProps } from './$types';

let { form }: PageProps = $props();

</script>

<h1>Much Todo About Nothing</h1>
<h2>Login</h2>
<form method="POST">
<input name="email" type="text" placeholder="email">
<input name="password" type="text" placeholder="password">
<button type="submit">Login</button>
</form>