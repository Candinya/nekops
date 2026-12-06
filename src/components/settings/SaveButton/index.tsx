import { Button, ButtonGroup } from "@mantine/core";
import { useTranslation } from "react-i18next";

interface SaveButtonProps {
  isEnabled: boolean;
}
const SaveButton = ({ isEnabled }: SaveButtonProps) => {
  const { t } = useTranslation("main", { keyPrefix: "settings" });

  return (
    <ButtonGroup mt="lg">
      <Button type="submit" disabled={!isEnabled}>
        {t("buttonSave")}
      </Button>
    </ButtonGroup>
  );
};

export default SaveButton;
