import { Checkbox, Box, styled } from "@mui/material";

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

export const ColoredCheckbox = styled(Checkbox)<{ checkedcolor: string }>(
  ({ checkedcolor }) => ({
    "&.Mui-checked": {
      color: checkedcolor,
    },
  })
);

export const ColorIndicator = styled(Box)<{ bgcolor: string }>(
  ({ bgcolor }) => ({
    width: 16,
    height: 16,
    borderRadius: "50%",
    backgroundColor: bgcolor,
  })
);
