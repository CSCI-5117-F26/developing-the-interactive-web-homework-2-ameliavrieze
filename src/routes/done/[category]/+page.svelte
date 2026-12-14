<script lang="ts">
	import LogOut from '#lib/LogOut.svelte';
	import { page } from '$app/state';
    import ToDoItem from '#lib/ToDoItem.svelte';
    let {data} = $props()
    const {todos} = data
</script>

<h1>Done: {page.params.category}</h1>

{#if todos.length == 0}
    <div>Nothing completed yet.</div>
{:else}
<ul>
    {#each todos as todo (todo._id.$oid)}
    <li>
        <form method="POST" action="?/uncheck">
            <input type="hidden" name="id" value={todo._id.$oid} />
            <input type="checkbox" name="checked" checked={todo.done} onchange={(e) => e.currentTarget.form.requestSubmit()}>
        </form>
        <ToDoItem contents={todo.contents} duedate={todo.duedate} _id={todo._id}/>
    </li>        
    {/each}
</ul>

{/if}
<div>
<a href="/todos/{page.params.category}">To Do: {page.params.category}</a>
<br>
<a href="/todos">To Do (all categories)</a>
</div>
<br>
<div>
<LogOut/>
</div>