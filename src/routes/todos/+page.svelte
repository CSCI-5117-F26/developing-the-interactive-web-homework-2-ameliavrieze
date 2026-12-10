<script lang="ts">
	import LogOut from '#lib/LogOut.svelte';
	import ToDoItem from '#lib/ToDoItem.svelte';
    let {data} = $props()
    const {todos} = data
    let contents=$state()
    let duedate=$state()
    let category=$state()
    // async function add() {
    //     const result = await fetch(`/todos}`, {
    //         method: "PATCH",
    //         headers: {"Content-Type": "application.json"},
    //         body: JSON.stringify({formData:{contents, duedate, category, id:crypto.randomUUID}})
    //     })
        
    // }

</script>

<h2>Add new</h2>
<form method="POST" action="?/add">
    <textarea bind:value={contents} name="contents"></textarea>
    <div>Category
    <input bind:value={category} type=text name='category'>
    </div>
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
        <ToDoItem contents={todo.contents} duedate={todo.duedate} category={todo.category} _id={todo._id}/>
    </li>        
    {/each}
</ul>

{/if}
<div>
<a href="/done">Done</a>
</div>

<div>
<LogOut/>
</div>