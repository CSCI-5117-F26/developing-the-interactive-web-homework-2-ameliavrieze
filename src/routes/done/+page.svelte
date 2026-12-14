<script lang="ts">
	import LogOut from '#lib/LogOut.svelte';
    import ToDoItem from '../../lib/ToDoItem.svelte';
    let {data} = $props()
    const {todos} = data
</script>

{#if todos.length == 0}
    <div>Nothing completed yet.</div>
{:else}
<h1>Done</h1>
<ul>
    {#each todos as todo (todo._id.$oid)}
    <li>
        <form method="POST" action="?/uncheck">
            <input type="hidden" name="id" value={todo._id.$oid} />
            <input type="checkbox" name="checked" checked={todo.done} onchange={(e) => e.currentTarget.form.requestSubmit()}>
        </form>
        <ToDoItem contents={todo.contents} duedate={todo.duedate} category={todo.category} _id={todo._id}/>
    </li>        
    {/each}
</ul>

{/if}
<div>
<a href="/todos">To Do</a>
</div>
<br>
<div>
<LogOut/>
</div>