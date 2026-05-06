import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddExpense from "./pages/AddExpense";
import ExpenseList from "./pages/ExpenseList";
import Summary from "./pages/Summary";
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import AddBoxIcon from '@mui/icons-material/AddBox';
import ListIcon from '@mui/icons-material/List';
import SummarizeIcon from '@mui/icons-material/Summarize';



export default function App() {
  return (
    <BrowserRouter>
    <h1 align="center" >Expense Tracker</h1>
      <div style={{display: 'flex', justifyContent: 'center', padding: '20px'}}>
    
        <ButtonGroup variant="outlined" className="btnGrp" >
        <Link to="/"><Button startIcon={<AddBoxIcon />} sx={{height:'40px',width: '280px', fontWeight:'bold' }}> Add </Button></Link> 
        <Link to="/list"><Button startIcon={<ListIcon/>} sx={{height:'40px',width: '280px', fontWeight:'bold' }}> List </Button></Link> 
        <Link to="/summary"><Button startIcon={<SummarizeIcon/>} sx={{height:'40px',width: '280px', fontWeight:'bold' }}> Summary </Button></Link>
        </ButtonGroup>
  
      </div><br/><br/><br/>

      <Routes>
        <Route path="/" element={<AddExpense />} />
        <Route path="/list" element={<ExpenseList />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </BrowserRouter>
  );
} 