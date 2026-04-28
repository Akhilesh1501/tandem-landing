export const supabaseEmp = {
  from: (table) => ({
    insert: async () => ({ data: [{}], error: null }),
    select: function() { return this; },
    eq: function() { return this; },
    then: (r) => r({ data: [], error: null }),
  }),
};
