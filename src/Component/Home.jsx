import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Overview from "./Overview";
import Transaction from "./Transaction";

const Container = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  margin: 30px 0 10px;
  width: 360px;
`;
const Home = (props) => {
  const [transaction, updateTransaction] = useState([]);
  const [income, updateIncome] = useState(0);
  const [expense, updateExpense] = useState(0);
  console.log("transactinon", transaction);

  const addTransaction = (payload) => {
    const transactionArray = [...transaction, payload];
    updateTransaction(transactionArray);
    console.log("Added", payload);
  };

  const calculateBalance = () => {
    let exp = 0;
    let inc = 0;
    transaction.map((payload) => {
      payload.type === "EXPENSE"
        ? (exp = exp + payload.amount)
        : (inc = inc + payload.amount);
    });
    updateExpense(exp);
    updateIncome(inc);
  };

  useEffect(() => calculateBalance(), [transaction]);

  return (
    <Container>
      <Overview
        addTransaction={addTransaction}
        expense={expense}
        income={income}
      />
      <Transaction transaction={transaction} />
    </Container>
  );
};

export default Home;
