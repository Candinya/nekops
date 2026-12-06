import { Button, ButtonGroup, Paper } from "@mantine/core";
import { useTranslation } from "react-i18next";

import styles from "./styles.module.css";

interface SaveButtonProps {
  isEnabled: boolean;
}
const SaveButton = ({ isEnabled }: SaveButtonProps) => {
  const { t } = useTranslation("main", { keyPrefix: "settings" });

  return (
    <Paper
      p="sm"
      pb={0}
      className={`${styles.wrapper} ${isEnabled ? styles.active : ""}`}
    >
      <ButtonGroup>
        <Button type="submit" disabled={!isEnabled} fullWidth>
          {t("buttonSave")}
        </Button>
      </ButtonGroup>
    </Paper>
  );
};

export default SaveButton;
