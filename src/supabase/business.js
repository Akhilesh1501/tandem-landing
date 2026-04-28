let authListeners = [];

export const supabase = {
  auth: {
    getUser: async () => ({ data: { user: null }, error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    signInWithPassword: async () => ({ data: {}, error: { message: 'Login not available in demo' } }),
    signOut: async () => {
      authListeners.forEach((cb) => cb('SIGNED_OUT', null));
      return { error: null };
    },
    resetPasswordForEmail: async () => ({ error: null }),
    updateUser: async () => ({ error: null }),
    onAuthStateChange: (cb) => {
      authListeners.push(cb);
      return { data: { subscription: { unsubscribe: () => { authListeners = authListeners.filter((l) => l !== cb); } } } };
    },
  },
  from: (table) => ({
    insert: async () => ({ data: [{}], error: null }),
    select: function() { return this; },
    eq: function() { return this; },
    then: (r) => r({ data: [], error: null }),
  }),
};
