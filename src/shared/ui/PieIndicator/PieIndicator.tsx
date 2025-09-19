import { Box, Typography } from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { generateColorLine } from "../../lib/helpers";

interface IProps {
  value: number;
  baseValue: number;
  index: number;
}

export const PieIndicator = ({ value, baseValue, index }: IProps) => {
  return (
    <Box mt={1} height={100}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            startAngle={180}
            endAngle={0}
            data={[
              {
                name: "filled",
                value: Math.min(value, baseValue),
              },
              {
                name: "empty",
                value: Math.max(baseValue - value, 0),
              },
            ]}
            innerRadius={30}
            outerRadius={40}
            paddingAngle={5}
            dataKey="value"
          >
            <Cell key="filled" fill={generateColorLine(index)} />
            <Cell key="empty" fill="#eee" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <Typography variant="body2" mt={0.5} align="center">
        {value} / {baseValue}
      </Typography>
    </Box>
  );
};
