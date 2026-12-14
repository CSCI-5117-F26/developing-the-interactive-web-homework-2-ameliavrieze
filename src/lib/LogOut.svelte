<script lang="ts">
    import { goto, refreshAll } from "$app/navigation";
    import { authClient } from "./auth.client";

    async function handleLogout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: async () => {
                    await refreshAll();
                    // await goto("/");
                },
            },
        });
    }
</script>

<button onclick={handleLogout}>
  Log Out
</button>