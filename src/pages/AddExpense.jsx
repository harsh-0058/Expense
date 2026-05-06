import { useState } from "react";
import { useDispatch } from "react-redux";
import { addExpense } from "../expenseSlice";
import {
  TextField,
  Button,
  MenuItem,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import { Formik, Form ,Field } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  title: Yup.string().required("* Title is required"),
  amount: Yup.number().required("* Amount is required").positive("* Amount must be positive"),
  category: Yup.string().required("* Category is required"),
  date: Yup.date().required("* Date is required"),
});

export default function AddExpense() {
  const dispatch = useDispatch();

  const handleSubmit = (values,{ resetForm }) => {
    dispatch(addExpense(values));
    resetForm();
  };

  // const [form, setForm] = useState({
  //   title: "",
  //   amount: "",
  //   category: "Food",
  //   date: "",
  // });

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   if (!form.title || form.amount <= 0 || !form.date) {
  //     alert("Fill all fields");
  //     return;
  //   }

  //   dispatch(addExpense(form));
  //   setForm({ title: "", amount: "", category: "Food", date: "" });
  // };

  return (
    <Paper sx={{ p: 3, maxWidth: 800, mx: "auto" }}>
      <Typography variant="h5" gutterBottom align="center" fontWeight='bold'>
        Add Expense
      </Typography><br/>
      <Formik
      initialValues={{
          title: "",
          amount: "",
          category: "",
          date: "",
      }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      >
        {({ errors, touched,values,handleChange }) => ( 
          <Form>

      <Stack spacing={2}>
      <TextField   
           name="title"
          label="Title" fullWidth
          error={touched.title && Boolean(errors.title)}
          helperText={touched.title && errors.title} />
        {/* <Field
        name="title"
          label="Title"
          as={TextField}
          fullWidth

          error={touched.title && Boolean(errors.title)}
          helperText={touched.title && errors.title}
        /> */}

        <Field
        name="amount"
          label="Amount"
          type="number"
          as={TextField}
          fullWidth
          error={touched.amount && Boolean(errors.amount)}
          helperText={touched.amount && errors.amount}
        />

        <Field
        name="category"
          select
          label="Category"
          as={TextField}
          fullWidth
          error={touched.category && Boolean(errors.category)}
          helperText={touched.category && errors.category}
        >
          <MenuItem >Select Category</MenuItem>
          <MenuItem value="Food">🍔 Food</MenuItem>
          <MenuItem value="Travel">🚗 Travel</MenuItem>
          <MenuItem value="Shopping">🛍️ Shopping</MenuItem>
          <MenuItem value="Bills">💡 Bills</MenuItem>
        </Field>

        <Field
        name="date"
          type="date"
          label="Date"
          as={TextField}
          fullWidth
          InputLabelProps={{ shrink: true }}
          error={touched.date && Boolean(errors.date)}
          helperText={touched.date && errors.date}
        />

        <Button variant="contained" type="submit">
          Add Expense
        </Button>
      </Stack>
      </Form>
        )}
      </Formik>
    </Paper>
  );
}