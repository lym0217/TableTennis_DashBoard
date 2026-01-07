export type MatchStatus = "IN_USE" | "EMPTY";

export interface Match {
  player1: string;
  player2: string;
}

export interface TableStatus {
  tableId: number;
  tableName: string;
  status: MatchStatus;
  match: Match | null;
}
