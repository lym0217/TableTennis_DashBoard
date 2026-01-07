import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

export default function Head() {
    return (
        <Box sx={{ bgcolor : "#8c8c8c", p : 2, borderRadius : 2, flexShrink : 0, }}>
            <Typography variant="h4" textAlign="center">
                🏓 탁구대 현황판 🏓
            </Typography>
        </Box>
    );
}