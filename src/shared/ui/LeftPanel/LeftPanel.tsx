import { Box, FormGroup, FormControlLabel } from "@mui/material";
import { generateColorLine } from "../../lib/helpers";
import { ColoredCheckbox, ColorIndicator, LeftPanelContainer } from "./LeftPanel.styles";
import { styles } from "../../../styles";

interface IProps<T> {
  data: Record<string, T>;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  indicator?: boolean;
}

export const LeftPanel = <T,>({
  data,
  selectedTags,
  toggleTag,
  indicator,
}: IProps<T>) => {
  return (
    <LeftPanelContainer>
      <FormGroup>
        {Object.keys(data).map((tag) => {
          const selectedIndex = selectedTags.indexOf(tag);
          const color =
            selectedIndex >= 0 ? generateColorLine(selectedIndex) : "#ccc";
          
            return (
            <FormControlLabel
              key={tag}
              control={
                <ColoredCheckbox
                  checked={selectedTags.includes(tag)}
                  onChange={() => toggleTag(tag)}
                  checkedcolor={color}
                />
              }
              label={
                <Box display="flex" alignItems="center" gap={1}>
                  {indicator && <ColorIndicator bgcolor={color} />}
                  <Box
                    component="span"
                    sx={styles.monospace}
                  >
                    {tag}
                  </Box>
                </Box>
              }
            />
          );
        })}
      </FormGroup>
    </LeftPanelContainer>
  );
};
