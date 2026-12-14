<script lang="ts">
	import LogOut from '#lib/LogOut.svelte';
	import ToDoItem from '#lib/ToDoItem.svelte';
	import { page } from '$app/state';
	import { defineParams } from '@sveltejs/kit/params';

    let {data} = $props()
    const {todos} = data    
    let contents=$state()
    let duedate=$state()

</script>

<h1>{page.params.category}</h1>

<h2>Add new</h2>
<form method="POST" action="?/add">
    <textarea bind:value={contents} name="contents"></textarea>
    <div>
    Due date
    <input bind:value={duedate} type="date" name="duedate">
    </div>
    <button>Add</button>
</form>

{#if todos.length == 0}
    <div>Nothing to do yet.</div>
{:else}
<h1>To Do</h1>
<ul>
    {#each todos as todo (todo._id.$oid)}
    <li>
        <form method="POST" action="?/check">
            <input type="hidden" name="id" value={todo._id.$oid} />
            <input type="checkbox" name="checked" checked={todo.done} onchange={(e) => e.currentTarget.form.requestSubmit()}>
        </form>
        <ToDoItem contents={todo.contents} duedate={todo.duedate} _id={todo._id}/>
    </li>        
    {/each}
</ul>

{/if}

<div>
<a href="/done/{page.params.category}">Done: {page.params.category}</a>
<br>
<a href="/todos">To do (all categories)</a>
</div>
<br>
<div>
<LogOut/>
</div>