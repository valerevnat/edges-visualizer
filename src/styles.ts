import { Box, styled } from "@mui/material";

export const LeftPanelContainer = styled(Box)(() => ({
  width: 250,
  overflow: "auto",
  backgroundColor: "rgba(10, 10, 30, 0.95)",
  color: "#fff",
  padding: "8px",
  borderRight: "1px solid rgba(255, 255, 255, 0.1)",
  height: "100vh",
  overflowY: "auto",
}));

export const PageContainer = styled(Box)(() => ({
  display: "flex",
  height: "100vh",
}));

export const ContentContainer = styled(Box)(() => ({
  flex: 1,
  padding: "16px",
  display: "flex",
  flexWrap: "wrap",
  gap: "16px",
  overflow: "auto",
}));

export const StatusIndicator = styled(Box)<{ active: boolean }>(({ theme, active }) => ({
  width: 60,
  height: 30,
  borderRadius: theme.shape.borderRadius,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.common.white,
  marginTop: theme.spacing(1),
  backgroundColor: active ? theme.palette.error.main : theme.palette.success.main,
}));

export const styles = {
  monospace: {
    fontFamily: "Monospace",
    letterSpacing: 1,
  },
  tagCard: {
    width: 250,
    minHeight: 150,
  },
  listItemButton: {
    mb: 0.5,
    borderRadius: 1,
    transition: "0.3s",
    "&.Mui-selected": {
      bgcolor: "linear-gradient(90deg, #3a0ca3, #7209b7)",
      color: "#fff",
      boxShadow: "0 0 10px rgba(114, 9, 183, 0.7)",
    },
    "&:hover": {
      bgcolor: "rgba(58,12,163,0.3)",
    },
  },
  content: {
    p: 2,
    display: "flex",
    flexDirection: "column",
  }
};
