import { createSlice } from "@reduxjs/toolkit";

const loadState = () => {
  try {
    const data = localStorage.getItem("expenses");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveState = (state) => {
  localStorage.setItem("expenses", JSON.stringify(state));
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState: loadState(),
  reducers: {
    addExpense: (state, action) => {
      state.push(action.payload);
      saveState(state);
    },
    deleteExpense: (state, action) => {
      const updated = state.filter((_, i) => i !== action.payload);
      saveState(updated);
      return updated;
    },
    editExpense: (state, action) => {
      const { index, expense } = action.payload;
      state[index] = expense;
      saveState(state);
    },
  },
});

export const { addExpense, deleteExpense, editExpense } = expenseSlice.actions;
export default expenseSlice.reducer;