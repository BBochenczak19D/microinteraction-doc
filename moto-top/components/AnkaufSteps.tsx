import type { ReactNode } from "react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { secondStepForm as t } from "@/content/ankaufsformular.de";
import type { AnkaufValues, Errors } from "@/lib/ankauf";
import { Field, FieldGroup } from "./Field";
import { FileUpload } from "./FileUpload";
import { Input, Textarea } from "./Input";
import { MonthYearPicker, yearRange } from "./MonthYearPicker";
import { SegmentControl } from "./SegmentControl";
import { YesNoSwitch } from "./YesNoSwitch";
import { Select, type SelectOption } from "./Select";
import styles from "./AnkaufSteps.module.css";

export type StepProps = {
  values: AnkaufValues;
  errors: Errors;
  set: (patch: Partial<AnkaufValues>) => void;
};

const now = new Date().getFullYear();
// Erstzulassung: 31 lat wstecz jak w produkcyjnych options. Inspektion: tyle samo.
// HU: produkcyjny kalendarz nie ma limitu — 5 lat wstecz do 3 lat w przód (patrz README).
const YEARS_PAST = yearRange(now, now - 30);
const YEARS_HU = yearRange(now + 3, now - 5);

/** { key: label } z produkcyjnego słownika → opcje selecta w tej samej kolejności */
const toOptions = (o: Record<string, string>): SelectOption[] => Object.entries(o).map(([value, label]) => ({ value, label }));

const yesNo = [
  { value: false, label: t.no_word },
  { value: true, label: t.yes_word },
];

/* ---------- treści tooltipów (1:1 z produkcji) ---------- */

function Tip({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <>
      {title && <strong>{title}</strong>}
      <p>{children}</p>
    </>
  );
}

function ImageTip({ title, description, imgTitle, src }: { title: string; description: string; imgTitle: ReactNode; src: string }) {
  return (
    <>
      <strong>{title}</strong>
      <p>{description}</p>
      <p>{imgTitle}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={269} height={187} />
    </>
  );
}

const ownersImgTitle = `${t.next_hu_tooltip_image_title} ${t.number_of_previous_owners_tooltip_image_title_teil2}`;
const huImgTitle = `${t.next_hu_tooltip_image_title} ${t.next_hu_tooltip_image_title_teil1}`;

function NextHuTip() {
  return (
    <>
      <strong>{t.next_hu}</strong>
      <p>{t.next_hu_tooltip_description_germany}</p>
      <p>{t.next_hu_tooltip_description_austria}</p>
      <p>{t.next_hu_tooltip_description_switzerland}</p>
      <p>{huImgTitle}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/next_hu.png" alt="" width={268} height={177} />
    </>
  );
}

function AccessoriesTip() {
  return (
    <>
      <strong>{t.accessories_tooltip_title_1}</strong>
      <p>{t.accessories_tooltip_description_1}</p>
      <strong>{t.accessories_tooltip_title_2}</strong>
      <p>{t.accessories_tooltip_description_2}</p>
    </>
  );
}

function ConsumablesTip() {
  const c = t.consumables_condition_popover;
  return (
    <div>
      <h4>{c.title}</h4>
      <div>{c.admission}</div>
      <div>
        <strong>{c.positive_options}</strong>
        {c.positive_description}
      </div>
      <div>
        <strong>{c.negative_options}</strong>
        {c.negative_description}
      </div>
    </div>
  );
}

function TiresTip({ type }: { type: "age" | "condition" }) {
  const c = type === "age" ? t.tires_age_popover : t.tires_condition_popover;
  const href =
    type === "age" ? "https://estimoto.de/images/DOT_nummer.jpg" : "https://estimoto.de/ratgeber/tipps-fur-den-motorradverkauf";
  return (
    <div>
      <h4>{c.title}</h4>
      <div>
        {c.admission}
        <a href={href} target="_blank" rel="noreferrer">
          {c.seeHow_link}
        </a>
        {c.description}
      </div>
    </div>
  );
}

function RentalTip() {
  const c = t.rental_popover;
  return (
    <div>
      <h4>{c.title}</h4>
      <div>
        {c.admission} <br />
        <br />
        <strong>{c.demo}</strong>
        {c.demo_description}
      </div>
      <div>
        <strong>{c.rental}</strong>
        {c.rental_description}
      </div>
      <div>
        <strong>{c.driving_course_vehicle}</strong>
        {c.driving_course_description}
      </div>
    </div>
  );
}

/* ---------- wspólne wiersze ---------- */

function YesNoRow({
  name,
  label,
  help,
  values,
  set,
}: {
  name: keyof AnkaufValues;
  label: string;
  help?: ReactNode;
} & Pick<StepProps, "values" | "set">) {
  return (
    <FieldGroup id={name} label={label} help={help} role="radiogroup" layout="row">
      {() => (
        <YesNoSwitch
          name={name}
          noLabel={yesNo[0].label}
          yesLabel={yesNo[1].label}
          value={values[name] as boolean}
          onChange={(v) => set({ [name]: v } as Partial<AnkaufValues>)}
        />
      )}
    </FieldGroup>
  );
}

function SelectField({
  name,
  label,
  help,
  options,
  placeholder,
  values,
  errors,
  set,
  isSearchable,
}: {
  name: keyof AnkaufValues & keyof Errors;
  label: string;
  help?: ReactNode;
  options: SelectOption[];
  placeholder?: string;
  isSearchable?: boolean;
} & StepProps) {
  return (
    <Field id={name} label={label} help={help} error={errors[name]}>
      {(p) => (
        <Select
          {...p}
          options={options}
          value={values[name] as string | undefined}
          onChange={(v) => set({ [name]: v } as Partial<AnkaufValues>)}
          placeholder={placeholder}
          isSearchable={isSearchable}
        />
      )}
    </Field>
  );
}

function DateField({
  name,
  label,
  help,
  years,
  values,
  errors,
  set,
}: {
  name: "first_registration" | "next_hu" | "last_inspection";
  label: string;
  help: ReactNode;
  years: number[];
} & StepProps) {
  const error = name === "last_inspection" ? undefined : errors[name];
  return (
    <FieldGroup id={name} label={label} help={help} error={error}>
      {(p) => (
        <MonthYearPicker
          {...p}
          months={t.months}
          years={years}
          value={values[name]}
          onChange={(v) => set({ [name]: v })}
        />
      )}
    </FieldGroup>
  );
}

/* ---------- Krok 2 — Fahrzeugdaten ---------- */

export function Step2(props: StepProps) {
  const { values, errors, set } = props;
  return (
    <>
      <div className={styles.grid}>
        <DateField
          {...props}
          name="first_registration"
          label={t.first_registration}
          years={YEARS_PAST}
          help={<Tip title={t.first_registration}>{t.first_registration_tooltip_description}</Tip>}
        />
        <Field
          id="total_mileage"
          label={t.total_mileage}
          help={<Tip title={t.total_mileage}>{t.total_mileage_tooltip_description}</Tip>}
          error={errors.total_mileage}
        >
          {(p) => (
            <Input
              {...p}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              suffix="km"
              value={values.total_mileage ?? ""}
              onChange={(e) => set({ total_mileage: e.target.value.replace(/\D/g, "") })}
            />
          )}
        </Field>
        <SelectField
          {...props}
          name="number_of_previous_owners"
          label={t.number_of_previous_owners}
          options={toOptions(t.number_of_previous_owners_options)}
          help={
            <ImageTip
              title={t.number_of_previous_owners}
              description={t.number_of_previous_owners_tooltip_description}
              imgTitle={ownersImgTitle}
              src="/images/number_of_owners.png"
            />
          }
        />
      </div>

      <div className={styles.switches}>
        <YesNoRow name="abs" label={t.abs} values={values} set={set} />
        <YesNoRow
          name="original_lacquer"
          label={t.original_lacquer}
          help={<Tip title={t.original_lacquer}>{t.original_lacquer_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
        <YesNoRow
          name="import_vehicle"
          label={t.import_vehicle}
          help={<Tip title={t.import_vehicle_tooltip_title}>{t.import_vehicle_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
        {values.import_vehicle && (
          <div className={styles.reveal}>
            <SelectField
              {...props}
              name="import_description"
              label={t.import_origin}
              options={toOptions(t.imported_vehicle_options)}
              placeholder={t.import_description}
              isSearchable
            />
          </div>
        )}
      </div>

      <Field id="accessories_description" label={t.accessories} help={<AccessoriesTip />} size="large">
        {(p) => (
          <Textarea
            {...p}
            value={values.accessories_description ?? ""}
            onChange={(e) => set({ accessories_description: e.target.value })}
          />
        )}
      </Field>

      <div className={styles.grid}>
        <Field
          id="vin"
          label={t.vin}
          optional={t.optional}
          help={
            <ImageTip title={t.vin} description={t.vin_tooltip_title} imgTitle={t.vin_tooltip_image_title} src="/images/number_of_owners.png" />
          }
        >
          {(p) => (
            <Input
              {...p}
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={values.vin ?? ""}
              onChange={(e) => set({ vin: e.target.value })}
            />
          )}
        </Field>
        <DateField {...props} name="next_hu" label={t.next_hu} years={YEARS_HU} help={<NextHuTip />} />
      </div>
    </>
  );
}

/* ---------- Krok 3 — Zustand & Verschleiß ---------- */

export function Step3(props: StepProps) {
  const { values, errors, set } = props;
  return (
    <>
      <div className={styles.grid}>
        <SelectField
          {...props}
          name="service_booklet"
          label={t.service_booklet}
          options={toOptions(t.service_booklet_options)}
          help={<Tip title={t.service_booklet}>{t.service_booklet_tooltip_description}</Tip>}
        />
        <DateField
          {...props}
          name="last_inspection"
          label={t.last_inspection}
          years={YEARS_PAST}
          help={<Tip title={t.last_inspection}>{t.last_inspection_tooltip_description}</Tip>}
        />
        <SelectField
          {...props}
          name="consumables_condition"
          label={t.consumables_condition}
          options={toOptions(t.consumables_options)}
          help={<ConsumablesTip />}
        />
        <SelectField
          {...props}
          name="tires_age"
          label={t.tires_age}
          options={toOptions(t.tires_age_options)}
          help={<TiresTip type="age" />}
        />
        <SelectField
          {...props}
          name="tires_condition"
          label={t.tires_condition}
          options={toOptions(t.tires_condition_options)}
          help={<TiresTip type="condition" />}
        />
      </div>

      <div className={styles.switches}>
        <YesNoRow
          name="roadworthy"
          label={t.roadworthy}
          help={<Tip title={t.roadworthy}>{t.roadworthy_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
        <YesNoRow
          name="accident_free"
          label={t.accident_free}
          help={<Tip title={t.accident_free}>{t.accident_free_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
        <YesNoRow
          name="not_wrecked"
          label={t.not_wrecked}
          help={<Tip title={t.not_wrecked}>{t.not_wrecked_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
        <YesNoRow
          name="defects"
          label={t.defects}
          help={<Tip title={t.defects}>{t.defects_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
        {values.defects && (
          <div className={styles.reveal}>
            <Field id="defects_description" label={t.accident_description} error={errors.defects_description}>
              {(p) => (
                <Textarea
                  {...p}
                  value={values.defects_description ?? ""}
                  onChange={(e) => set({ defects_description: e.target.value })}
                />
              )}
            </Field>
          </div>
        )}
        <YesNoRow name="rental" label={t.rental} help={<RentalTip />} values={values} set={set} />
        {values.rental && (
          <div className={styles.reveal}>
            <SelectField
              {...props}
              name="rental_description"
              label={t.rental_description}
              options={toOptions(t.rental_description_options)}
            />
          </div>
        )}
      </div>
    </>
  );
}

/* ---------- Krok 4 — Bilder ---------- */

export function Step4({ values, set }: StepProps) {
  const showDefects = !values.not_wrecked || !values.accident_free || values.defects;
  return (
    <>
      <div className={styles.photosIntro}>
        <h2 className={styles.stepHeading}>{t.progres_bar_options.photos_progres_bar}</h2>
        <h3 className={styles.photosAdvice}>
          {t.photo_description} {" "}
          <a href={t.photo_advice_link} target="_blank" rel="noreferrer">
            {t.tips_for_taking_pictures}
          </a>
        </h3>
      </div>

      <ul className={styles.tiles}>
        <li className={styles.tile}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hint-moto.8a3803b5.png" alt="" width={357} height={193} />
          <span>
            <span>{t.left_and_right}</span>
            {" "}
            <strong>{t.left}</strong>
            {" "}
            <span>{t.and}</span>
            {" "}
            <strong>{t.right}</strong>
          </span>
        </li>
        <li className={styles.tile}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hint-motor-wheel.7c473935.png" alt="" width={117} height={134} />
          <span>{t.rear_and_front}</span>
        </li>
        <li className={styles.tile}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hint-motor-steering.3d41e572.png" alt="" width={222} height={121} />
          <span>{t.cockpit_with_handlebars}</span>
        </li>
        {showDefects && (
          <li className={styles.tile}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hint-crack-icon.4039884f.png" alt="" width={640} height={640} />
            <span>{t.photo_upload_defects}</span>
          </li>
        )}
      </ul>

      <FileUpload
        title={t.upload}
        subtitle={t.max_images}
        max={8}
        accept="image/jpg, image/jpeg, image/png, image/bmp"
        photos={values.photos_attributes}
        onChange={(photos_attributes) => set({ photos_attributes })}
      />

      <p className={styles.info}>
        <InformationCircleIcon aria-hidden="true" width={20} height={20} />
        <span>
          <span>{t.photos_description}</span> <span>{t.photos_additional_description}</span>
        </span>
      </p>
    </>
  );
}

/* ---------- Krok 5 — Kontakt ---------- */

export function Step5(props: StepProps) {
  const { values, errors, set } = props;
  const text = (name: "first_name" | "last_name" | "zip_code" | "place" | "email" | "phone_number") => ({
    value: values[name] ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set({ [name]: e.target.value }),
  });
  return (
    <>
      <div className={styles.grid}>
        <Field id="suggested_retail_price" label={t.suggested_retail_price} error={errors.suggested_retail_price}>
          {(p) => (
            <Input
              {...p}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              suffix={t.suggested_retail_price_currency}
              value={values.suggested_retail_price ?? ""}
              onChange={(e) => set({ suggested_retail_price: e.target.value.replace(/\D/g, "") })}
            />
          )}
        </Field>
        <SelectField {...props} name="selling_period" label={t.selling_period} options={[...t.selling_period_options]} />
      </div>

      <div className={styles.switches}>
        <YesNoRow
          name="financed_vehicle"
          label={t.financed}
          help={<Tip title={t.financed}>{t.financed_tooltip_description}</Tip>}
          values={values}
          set={set}
        />
      </div>

      {/* Na produkcji „Kontakt” to <div>, a Frau/Herr nie ma własnej etykiety — grupę nazywa ten nagłówek. */}
      <div id="contact-label" className={styles.contact}>
        {t.progres_bar_options.contact}
      </div>

      <div
        role="radiogroup"
        aria-labelledby="contact-label"
        aria-describedby={errors.gender ? "gender-error" : undefined}
        aria-invalid={errors.gender ? true : undefined}
        className={styles.gender}
      >
        <SegmentControl
          name="gender"
          firstId="gender"
          options={[
            { value: "female" as const, label: t.female },
            { value: "male" as const, label: t.male },
          ]}
          value={values.gender}
          onChange={(gender) => set({ gender })}
          invalid={Boolean(errors.gender)}
        />
        {errors.gender && (
          <p id="gender-error" className={styles.error}>
            {errors.gender}
          </p>
        )}
      </div>

      <div className={styles.grid}>
        <Field id="first_name" label={t.first_name} error={errors.first_name}>
          {(p) => <Input {...p} type="text" autoComplete="given-name" {...text("first_name")} />}
        </Field>
        <Field id="last_name" label={t.last_name} error={errors.last_name}>
          {(p) => <Input {...p} type="text" autoComplete="family-name" {...text("last_name")} />}
        </Field>
        <Field id="zip_code" label={t.zip_code} error={errors.zip_code}>
          {(p) => <Input {...p} type="text" inputMode="numeric" autoComplete="postal-code" {...text("zip_code")} />}
        </Field>
        <Field id="place" label={t.city} optional={t.optional}>
          {(p) => <Input {...p} type="text" autoComplete="address-level2" {...text("place")} />}
        </Field>
        <Field id="email" label={t.email} error={errors.email}>
          {(p) => <Input {...p} type="email" autoComplete="email" {...text("email")} />}
        </Field>
        <Field id="phone_number" label={t.phone_number} error={errors.phone_number}>
          {(p) => <Input {...p} type="tel" autoComplete="tel" {...text("phone_number")} />}
        </Field>
      </div>

      <div className={styles.switches}>
        <YesNoRow
          name="estimoto_processing"
          label={t.estimoto_processing}
          help={<Tip title={t.estimoto_processing}>{t.estimoto_processing_desc}</Tip>}
          values={values}
          set={set}
        />
      </div>

      <p className={styles.policy}>
        {t.policy_prefix}
        {" "}
        <a href={t.regulations_link} target="_blank" rel="noreferrer">
          {t.regulations}
        </a>
        {" "}
        {t.policy_and}
        {" "}
        <a href={t.private_policy_link} target="_blank" rel="noreferrer">
          {t.private_policy}
        </a>
      </p>
    </>
  );
}
