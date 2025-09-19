import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, Typography } from "@mui/material";
import { fetchCurrents } from "../api/queries";
import { LeftPanel } from "../shared/ui/LeftPanel/LeftPanel";
import { LoadingPage } from "./LoadingPage";
import { PieIndicator } from "../shared/ui/PieIndicator/PieIndicator";
import {
  ContentContainer,
  PageContainer,
  StatusIndicator,
  styles,
} from "../styles";

export const CurrentsPage = () => {
  const { edgeId } = useParams<{ edgeId: string }>();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["currents", edgeId],
    queryFn: () => fetchCurrents(edgeId!),
    enabled: !!edgeId,
  });

  const baseValue = useMemo(() => {
    if (!data) return 1;
    const base = data?.["Base_pumps_Ia_Amps"];
    return typeof base === "number" && base > 0 ? base : 100;
  }, [data]);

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
      />

      <ContentContainer>
        {selectedTags.length === 0 ? (
          <Typography variant="h6" sx={styles.monospace}>
            Выберите теги для отображения
          </Typography>
        ) : (
          selectedTags.map((tag, index) => {
            const value = data[tag];

            return (
              <Card key={tag} sx={styles.tagCard}>
                <CardContent>
                  <Typography variant="subtitle1">{tag}</Typography>

                  {typeof value === "boolean" ? (
                    <StatusIndicator active={value}>
                      {value ? "ON" : "OFF"}
                    </StatusIndicator>
                  ) : typeof value === "number" ? (
                    <PieIndicator value={value} baseValue={baseValue} index={index}/>
                  ) : null}
                </CardContent>
              </Card>
            );
          })
        )}
      </ContentContainer>
    </PageContainer>
  );
};
