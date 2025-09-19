import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Box, Typography, Paper } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { generateColorLine } from "../shared/lib/helpers";
import { fetchHistory } from "../api/queries";
import { LeftPanel } from "../shared/ui/LeftPanel/LeftPanel";
import { LoadingPage } from "./LoadingPage";
import { PageContainer, styles } from "../styles";

export const HistoriesPage = () => {
  const { edgeId } = useParams<{ edgeId: string }>();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["history", edgeId],
    queryFn: () => fetchHistory(edgeId!),
    enabled: !!edgeId,
  });

  //TODO: данные для Recharts
  const chartData = useMemo(() => {
    if (selectedTags.length === 0) return [];

    const timestamps = Array.from(
      new Set(
        selectedTags.flatMap((tag) => data?.[tag].map((p) => p.timestamp))
      )
    ).sort();

    return timestamps.map((ts) => {
      if (!ts) return null;
      const point: Record<string, string | number> = { timestamp: ts };
      selectedTags.forEach((tag) => {
        const tagPoint = data?.[tag].find((p) => p.timestamp === ts);
        point[tag] = tagPoint ? tagPoint.value : 0;
      });
      return point;
    });
  }, [selectedTags, data]);

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );

  if (isLoading) return <LoadingPage />;
  if (!data) return null;

  return (
    <PageContainer>
      <LeftPanel
        data={data}
        selectedTags={selectedTags}
        toggleTag={toggleTag}
        indicator
      />

      <Box flex={1} p={2} display="flex" flexDirection="column" minHeight={0}>
        {selectedTags.length === 0 ? (
          <Typography variant="h6" sx={styles.monospace}>
            Выберите теги для отображения графика
          </Typography>
        ) : (
          <Paper sx={{ flex: 1, p: 2 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                {selectedTags.map((tag, index) => (
                  <Line
                    key={tag}
                    type="monotone"
                    dataKey={tag}
                    stroke={generateColorLine(index)}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        )}
      </Box>
    </PageContainer>
  );
};
