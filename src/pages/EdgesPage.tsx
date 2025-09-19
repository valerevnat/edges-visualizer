import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Chip,
  Divider,
} from "@mui/material";
import { fetchEdges } from "../api/queries";
import { LoadingPage } from "./LoadingPage";
import { LeftPanelContainer, PageContainer, styles } from "../styles";

export const EdgesPage = () => {
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);
  const navigate = useNavigate();

  const { data: edges, isLoading } = useQuery({
    queryKey: ["edges"],
    queryFn: fetchEdges,
  });

  if (isLoading) return <LoadingPage />;

  return (
    <PageContainer>
      <LeftPanelContainer>
        <List>
          {edges?.map((edge) => (
            <ListItemButton
              key={edge}
              selected={selectedEdge === edge}
              onClick={() => setSelectedEdge(edge)}
              sx={styles.listItemButton}
            >
              <ListItemText
                primary={edge}
                primaryTypographyProps={styles.monospace}
              />
            </ListItemButton>
          ))}
        </List>
      </LeftPanelContainer>

      <Box sx={styles.content}>
        {selectedEdge ? (
          <>
            <Typography variant="h5">{selectedEdge}</Typography>
            <Typography variant="subtitle1">{selectedEdge}</Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="h6">Boolean-теги:</Typography>
            <Box display="flex" flexWrap="wrap" gap={1} mt={1}>
              <Chip label="Off" color="error" />
              <Chip label="On" color="success" />
            </Box>
            <Box mt={2}>
              <Chip
                label="Currents"
                onClick={() => navigate(`/edges/${selectedEdge}/currents`)}
                variant="outlined"
              />
              <Chip
                label="Histories"
                onClick={() => navigate(`/edges/${selectedEdge}/histories`)}
                variant="outlined"
                sx={{ ml: 1 }}
              />
            </Box>
          </>
        ) : (
          <Typography sx={styles.monospace}>
            Выберите космический объект
          </Typography>
        )}
      </Box>
    </PageContainer>
  );
};
