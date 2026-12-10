<script lang="ts">
    import { goto } from "$app/navigation";
    import { authClient } from "./auth.client";

    async function handleLogout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    goto("/");
                },
            },
        });
    }
</script>

<button onclick={handleLogout}>
  Log Out
</button>