import { useSelector, useDispatch } from "react-redux";
import { deleteExpense, editExpense } from "../expenseSlice";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import moment from "moment";


import {
  TextField,
  MenuItem,
  Paper,
  Stack,
  Typography,
  Button
} from "@mui/material";
import { useState } from "react";

export default function ExpenseList() {
  const expenses = useSelector((state) => state.expenses);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const filtered = expenses.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase()) &&
    (filter ? e.category === filter : true)
  );

  const handleEdit = (index) => {
    const expense = expenses[index];
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDate(expense.date);
    setEditIndex(index);
  };

  const handleSave = () => {
    dispatch(editExpense({ index: editIndex, expense: { title, amount, category, date } }));
    setEditIndex(null);
    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };
  
   const rows = [{
   item: title , price: amount, category: category , date: date
           }]


  return (
    <Paper sx={{ p: 3, maxWidth: 800, mx: "auto" }}>

    <Stack spacing={2}>
      <Typography variant="h5" align="center" fontWeight='bold'>Expense List</Typography><br/>

      <TextField
        label="Search"
        fullWidth
        onChange={(e) => setSearch(e.target.value)}
      />

      <TextField
        select
        label="Filter by Category"
        fullWidth
        onChange={(e) => setFilter(e.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Food">🍔 Food</MenuItem>
        <MenuItem value="Travel">🚗 Travel</MenuItem>
        <MenuItem value="Shopping">🛍️ Shopping</MenuItem>
        <MenuItem value="Bills">💡 Bills</MenuItem>
      </TextField>

      {editIndex !== null && (
        <Stack spacing={2}>
          <TextField label="Title" fullWidth value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextField label="Amount" fullWidth value={amount} onChange={(e) => setAmount(e.target.value)} />
          <TextField select label="Category" fullWidth value={category} onChange={(e) => setCategory(e.target.value)} >
            <MenuItem value="Food">Food</MenuItem>
            <MenuItem value="Travel">Travel</MenuItem>
            <MenuItem value="Shopping">Shopping</MenuItem>
            <MenuItem value="Bills">Bills</MenuItem>
          </TextField>
          <TextField label="Date" fullWidth value={date} onChange={(e) => setDate(e.target.value)} />
          <Stack direction="row" justifyContent="center">
            <Button variant="contained" color="primary" sx={{ fontWeight: 'bold', width: '200px'}} onClick={handleSave}>Save</Button>
          </Stack>
        </Stack>
      )}

        <Paper
          sx={{
            p: 2,
            maxWidth:800,
            mx:"auto"
          }}
        >
    <Typography>           
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Date</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        {filtered.map((e, i) => <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{e.title}</TableCell>
              <TableCell>{e.amount}</TableCell>
              <TableCell>{e.category}</TableCell>
              <TableCell>{moment(e.date).format('DD-MM-YYYY')}</TableCell>
              <TableCell align="center">
          <div style={{ display: 'flex' , justifyContent: 'center', gap:'5px'}}>

          <Button
            color="primary"
            variant="contained"
            onClick={() => handleEdit(i)}
            startIcon={<EditIcon/>}
          >
            Edit
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => dispatch(deleteExpense(i))}
            startIcon={<DeleteIcon/>}
          >
            Delete
          </Button>
          </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>)}
      </Table>
    </TableContainer>

     </Typography>
          
          
        </Paper>
      
    </Stack>
        </Paper>

  );
}