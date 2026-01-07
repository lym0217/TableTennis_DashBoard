import Box from "@mui/material/Box"
import { Button } from "@mui/material";
export default function Main(){
    return (
        <Box sx={{ height: 64, bgcolor: "#212121", display: "flex", alignItems: "center", justifyContent: "space-around", borderTop: "2px solid black",}}>
            <Button variant="contained" color="success">
                ➕ 탁구대 생성
            </Button>

            <Button variant="contained" color="info">
                🔄 새로고침
            </Button>

            <Button variant="contained" color="error">
                🧹 초기화
            </Button>
        </Box>

    );
}