import { createColorScheme, createLocalStorage } from "@ui-sdk/core";
import { Preferences, usePreference } from "@ui-sdk/react/preferences";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { Monitor, Moon, Sun } from "lucide-react";

const THEMES = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

const colorScheme = createColorScheme({
  global: true,
  storage: createLocalStorage("katas-theme"),
});

export function ThemeControl() {
  const { value } = usePreference(colorScheme);
  return (
    <Preferences preferences={[colorScheme]}>
      <SegmentedControl
        aria-label="Theme"
        value={value}
        onValueChange={(next) => {
          const chosen = THEMES.find((item) => item.value === next);
          if (chosen) colorScheme.set(chosen.value);
        }}
      >
        <SegmentedControlIndicator />
        {THEMES.map(({ value, label, Icon }) => (
          <SegmentedControlItem key={value} value={value} aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </Preferences>
  );
}
