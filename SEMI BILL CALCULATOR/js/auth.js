async function initAuth() {
    const { data } = await supabaseClient.auth.getSession();
    return data.session;
}

async function getCurrentUser() {
    const { data } = await supabaseClient.auth.getUser();
    return data.user;
}

async function signOut() {
    const { error } = await supabaseClient.auth.signOut();
    return !error;
}
