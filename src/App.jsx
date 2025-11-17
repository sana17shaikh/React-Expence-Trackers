import React from "react";
import styled from "styled-components";
import Home from "./Component/Home";

const Container = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  margin: 30px 0 10px;
`;

const Header = styled.div`
  font-size: 25px;
  font-weight: bold;
`;
const App = () => {
  return (
    <>
      <Container>
        <Header>Expense Tracker</Header>
        <Home />
      </Container>
    </>
  );
};

export default App;
