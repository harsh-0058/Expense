import { useSelector } from "react-redux";
import { Paper, Typography, Stack } from "@mui/material";

export default function Summary() {
  const expenses = useSelector((state) => state.expenses);

  const totals = {
    Food: 0,
    Travel: 0,
    Shopping: 0,
    Bills: 0,
  };

  expenses.forEach((e) => {
    totals[e.category] += Number(e.amount);
  });

  return (
        <Paper sx={{ p: 3, maxWidth: 800, mx: "auto" }}>

    <Stack spacing={2}>
      <Typography variant="h5" align="center" fontWeight='bold'>Expense Summary</Typography><br/>

      {Object.keys(totals).map((cat) => (
        <Paper key={cat} sx={{ p: 2 }}>
          <Typography>
            {cat}: ₹{totals[cat]}
          </Typography>
        </Paper>
      ))}
    </Stack>
    </Paper>
  );
}