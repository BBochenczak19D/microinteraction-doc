import ReactSelect, { components, type InputProps, type SingleValue } from "react-select";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import type { ControlProps } from "./Field";
import styles from "./Select.module.css";

export type SelectOption = { value: string; label: string };

type Props = ControlProps & {
  options: readonly SelectOption[];
  value: string | undefined;
  onChange: (value: string) => void;
  placeholder?: string;
  isSearchable?: boolean;
  /** Gdy pole nie ma własnego <label htmlFor> (np. „Jahr” obok „Monat”) — id elementów z nazwą */
  ariaLabelledBy?: string;
};

// react-select domyślnie ogłasza stan po angielsku („option X focused…”). Opcje mają role="option"
// i aria-activedescendant, więc czytnik i tak je odczyta — wyciszamy angielskie komunikaty zamiast
// dopisywać nowe niemieckie copy.
const silent = { guidance: () => "", onChange: () => "", onFilter: () => "", onFocus: () => "" };

// Wyszukiwanie od początku słowa: „Ya” → Yamaha, Yadea (nie „Royal Enfield”), „Enf” → Royal Enfield.
// Kolejność listy z produkcji zostaje.
function filterByWordStart(option: { label: string }, input: string) {
  const q = input.trim().toLowerCase();
  if (!q) return true;
  return option.label
    .toLowerCase()
    .split(/[\s\-/]+/)
    .some((word) => word.startsWith(q)) || option.label.toLowerCase().startsWith(q);
}

// Stały komponent (poza renderem): gdyby powstawał na nowo przy zmianie describedBy, react-select
// zamontowałby <input> od nowa i fokus po błędzie walidacji spadłby na <body>.
function DescribedInput(p: InputProps<SelectOption, false>) {
  const { describedBy } = p.selectProps as typeof p.selectProps & { describedBy?: string };
  return <components.Input {...p} aria-describedby={describedBy} />;
}

/**
 * react-select jak na produkcji, ale dostępny: inputId = id z <label htmlFor>, aria-describedby
 * i aria-invalid na combobox, menu zamyka się po wyborze, menuPlacement="auto" + maxMenuHeight,
 * żeby lista nie wychodziła poza ekran na telefonie.
 */
export function Select({
  id,
  describedBy,
  invalid,
  options,
  value,
  onChange,
  placeholder = "",
  isSearchable = false,
  ariaLabelledBy,
}: Props) {
  const selected = options.find((o) => o.value === value) ?? null;

  return (
    <ReactSelect<SelectOption, false>
      instanceId={id}
      inputId={id}
      options={options}
      value={selected}
      onChange={(o: SingleValue<SelectOption>) => o && onChange(o.value)}
      placeholder={placeholder}
      isSearchable={isSearchable}
      aria-invalid={invalid || undefined}
      aria-labelledby={ariaLabelledBy}
      // @ts-expect-error — własny prop, trafia do selectProps i czyta go DescribedInput
      describedBy={describedBy}
      ariaLiveMessages={silent}
      filterOption={filterByWordStart}
      noOptionsMessage={() => null}
      // ✓ przy wybranej opcji (DS: Select menu) — stan widoczny nie tylko kolorem tła
      formatOptionLabel={(o, meta) =>
        meta.context === "menu" && meta.selectValue.some((v) => v.value === o.value) ? (
          <span className={styles.optionLabel}>
            {o.label}
            <CheckIcon aria-hidden="true" width={18} height={18} />
          </span>
        ) : (
          o.label
        )
      }
      closeMenuOnSelect
      blurInputOnSelect={false}
      menuPlacement="auto"
      maxMenuHeight={6 * 44}
      menuShouldScrollIntoView
      unstyled
      components={{
        Input: DescribedInput,
        IndicatorSeparator: null,
        DropdownIndicator: () => <ChevronDownIcon aria-hidden="true" width={20} height={20} className={styles.chevron} />,
      }}
      classNames={{
        container: () => styles.container,
        control: (s) =>
          [styles.control, s.isFocused && styles.focused, invalid && styles.invalid].filter(Boolean).join(" "),
        valueContainer: () => styles.valueContainer,
        placeholder: () => styles.placeholder,
        singleValue: () => styles.singleValue,
        input: () => styles.input,
        indicatorsContainer: () => styles.indicators,
        menu: () => styles.menu,
        menuList: () => styles.menuList,
        option: (s) =>
          [styles.option, s.isFocused && styles.optionFocused, s.isSelected && styles.optionSelected]
            .filter(Boolean)
            .join(" "),
      }}
    />
  );
}
