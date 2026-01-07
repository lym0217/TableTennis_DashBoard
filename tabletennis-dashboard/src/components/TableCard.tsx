import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";
import { TableStatus } from "../types/table";

interface TableCardProps {
  tableName: string;
  status: TableStatus["status"];
  match: TableStatus["match"];
}

const statusConfig = {
  IN_USE: { label: "경기 중", color: "error" },
  EMPTY: { label: "비어있음", color: "success" },
} as const;

export default function TableCard({
  tableName,
  status,
  match,
}: TableCardProps) {
  return (
    <Card sx={{ minWidth: 250 }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h6">{tableName}</Typography>

          <Chip
            label={statusConfig[status].label}
            color={statusConfig[status].color}
          />

          {status === "IN_USE" && match && (
            <Typography>
              {match.player1} <b>VS</b> {match.player2}
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
