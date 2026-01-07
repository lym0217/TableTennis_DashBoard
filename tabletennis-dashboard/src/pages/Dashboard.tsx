import { Container, Typography } from "@mui/material";
import Head from "../components/Head";
import Main from "../components/Main";
import Menu from "../components/Menu";

export default function Dashboard() {
  return (
    <Container maxWidth={false} sx={{  px : 2, minHeight: "100vh", boxSizing : "border-box", py : 2, display: "flex", flexDirection: "column", }}>
        <Head />
        <Main />
        <Menu />
    </Container>
  );
}
