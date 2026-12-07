import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/router";
import { Step2, Step3, Step4, Step5 } from "@/components/AnkaufSteps";
import { firstStepFormPage as page, secondStepForm as t } from "@/content/ankaufsformular.de";
import { focusFirstError, initialValues, STEP1_STORAGE_KEY, validateStep, type AnkaufValues, type Errors } from "./ankauf";

export const stepNames = [
  t.progres_bar_options.basic_information,
  t.progres_bar_options.vehicle_data,
  t.progres_bar_options.technical_condition,
  t.progres_bar_options.photos_progres_bar,
  t.progres_bar_options.contact,
] as const;

const steps = { 2: Step2, 3: Step3, 4: Step4, 5: Step5 } as const;

/**
 * Stan i zachowanie formularza skupu (kroki 1–5).
 * Krok 1 wysłany ze strony głównej przychodzi przez sessionStorage i od razu otwiera krok 2.
 */
export function useAnkaufWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<AnkaufValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const stepperRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STEP1_STORAGE_KEY);
      if (saved) {
        sessionStorage.removeItem(STEP1_STORAGE_KEY);
        setValues((v) => ({ ...v, ...JSON.parse(saved) }));
        setStep(2);
      }
    } catch {}
  }, []);

  // Zmiana kroku: fokus na stepper (tytuł z nazwą kroku ustawia <Head> na stronie)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    stepperRef.current?.focus();
  }, [step]);

  const set = (patch: Partial<AnkaufValues>) => {
    setValues((v) => ({ ...v, ...patch }));
    const cleared = Object.keys(patch).filter((k) => k in errors);
    if (cleared.length) setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !cleared.includes(k))));
  };

  const next = (e: FormEvent) => {
    e.preventDefault();
    const found = validateStep(step, values);
    setErrors(found);
    if (Object.keys(found).length) {
      // Po renderze z błędami — fokus na pierwszym błędnym polu
      requestAnimationFrame(() => focusFirstError(found));
      return;
    }
    if (step < 5) {
      setStep(step + 1);
      return;
    }
    // Prototyp: nic nie wysyłamy na produkcję — tylko log payloadu, potem strona podziękowania (jak na produkcji
    // /thankyou/[context]). Numer identyfikacyjny jest przykładowy (na produkcji nadaje go backend).
    const payload = { ...values, photos_attributes: values.photos_attributes.map((p) => p.file.name) };
    console.log("[moto-top prototyp] Senden — payload:", payload);
    const digits = () => String(Math.floor(1000 + Math.random() * 9000));
    const hashId = `MT-${digits()}-${digits()}`;
    router.push({ pathname: "/thankyou/[context]", query: { context: "ankauf", hashId } });
  };

  const back = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  return {
    step,
    setStep,
    values,
    errors,
    set,
    next,
    back,
    stepperRef,
    StepBody: step > 1 ? steps[step as 2 | 3 | 4 | 5] : null,
    // Kroki 2–5: nazwa kroku ze steppera + tytuł strony kroków z produkcji
    title: step === 1 ? page.page_title : `${stepNames[step - 1]} – ${t.page_title}`,
  };
}
