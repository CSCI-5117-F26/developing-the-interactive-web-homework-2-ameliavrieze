<script lang="ts">
    let {data} = $props()
    const {todo} = data    

</script>

<div>{todo.contents} {todo.duedate} {todo.category}</div>
<button>Mark Complete</button>