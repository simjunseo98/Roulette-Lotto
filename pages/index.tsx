import styled from "styled-components";

export default function Home() {
  return (
    <HomeWrapper>
      <h1>Hello World</h1>
    </HomeWrapper>
  );
}

const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
