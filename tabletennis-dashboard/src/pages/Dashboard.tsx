import { Container, Typography } from "@mui/material";


export default function Dashboard(){
    return(
        <Container sx={{mt:4}}>
            <Typography variant="h4" gutterBottom>
                🏓탁구대 현황🏓
            </Typography>
        </Container>
    );
}