<script lang="ts">
	import LogOut from '#lib/LogOut.svelte';
	import { enhance } from '$app/forms';

    let {data} = $props()  
    let editing = $state(false)
    function edit(){
        editing = true
    }

</script>

{#if editing}
<form method="POST" action="?/edit" use:enhance={() => {
    return async ({ update }) => {
      await update();
      editing = false;
    };}}>
<textarea bind:value={data.todo.contents} name="contents"></textarea>
<br>
<label for="category">Category</label>
<input type="text" name="category" bind:value={data.todo.category}>
<br>
<button type="submit">Save</button>
</form>
{:else}

<div>{data.todo.contents} 
    <br>Due date: {data.todo.duedate} 
    <br>Category: {data.todo.category}</div>

<button onclick={edit}>Edit</button>
{/if}

<form method="POST" action="?/check">
    <button disabled={data.todo.done}>Mark Complete</button>
</form>
<br>
<div>
<a href="/todos">To do</a>
</div>
<br>
<div>
<LogOut/>
</div>