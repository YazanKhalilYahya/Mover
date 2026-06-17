"use client";

import { useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import FormSelect from "@/components/ui/form-select";
import { AnimatePresence, motion } from "motion/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingInput } from "@/lib/validations/booking";

const stepFields: Array<Array<keyof BookingInput>> = [
  ["fullName", "phone", "email", "moveDate", "fromCity", "toCity"],
  ["moveSize", "serviceType", "notes", "captchaToken"],
];

type SuccessState = {
  name: string;
  moveDate: string;
  fromCity: string;
  toCity: string;
} | null;

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState("");
  const [successState, setSuccessState] = useState<SuccessState>(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const turnstileRef = useRef<TurnstileInstance | null>(null);

  const currentStep = useMemo(() => step + 1, [step]);
  const totalSteps = stepFields.length;
  const progressWidth = `${(currentStep / totalSteps) * 100}%`;

  const {
    control,
    register,
    handleSubmit,
    trigger,
    reset,
    setValue,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      moveDate: "",
      fromCity: "",
      toCity: "",
      moveSize: "",
      serviceType: "",
      notes: "",
      captchaToken: "",
    },
  });

  const nextStep = async () => {
    setServerError("");

    const fields = stepFields[step];
    const isValid = await trigger(fields);

    if (!isValid) return;
    setStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const prevStep = () => {
    setServerError("");
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = async (values: BookingInput) => {
    setServerError("");

    if (!captchaToken) {
      setError("captchaToken", {
        type: "manual",
        message: "Bitte bestätigen Sie die Sicherheitsprüfung.",
      });
      return;
    }

    const payload = {
      ...values,
      captchaToken,
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(
          data?.error || "Die Anfrage konnte nicht gesendet werden.",
        );
        return;
      }

      setSuccessState({
        name: values.fullName,
        moveDate: values.moveDate,
        fromCity: values.fromCity,
        toCity: values.toCity,
      });

      reset();
      setCaptchaToken("");
      setStep(0);
      turnstileRef.current?.reset();
    } catch {
      setServerError("Beim Senden ist ein Fehler aufgetreten.");
    }
  };

  const handleNewRequest = () => {
    setSuccessState(null);
    setServerError("");
    setStep(0);
    setCaptchaToken("");
    turnstileRef.current?.reset();
  };

  return (
    <div className="booking-form-shell">
      <AnimatePresence
        mode="wait"
        initial={false}
      >
        {successState ? (
          <motion.div
            key="success-state"
            className="booking-success"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="booking-success-icon"
              initial={{ scale: 0.7, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{
                delay: 0.08,
                duration: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                />
                <path d="M7 12.5 10.2 15.7 17.2 8.8" />
              </svg>
            </motion.div>

            <div className="booking-success-copy">
              <p className="booking-success-eyebrow">Anfrage gesendet</p>
              <h3>Vielen Dank, {successState.name}.</h3>
              <p>
                Ihre Umzugsanfrage für <strong>{successState.fromCity}</strong>{" "}
                nach <strong>{successState.toCity}</strong> am{" "}
                <strong>{successState.moveDate}</strong> wurde erfolgreich
                übermittelt.
              </p>
              <p className="booking-success-next">
                Unser Team meldet sich zeitnah bei Ihnen, um die Details zu
                bestätigen und das weitere Vorgehen mit Ihnen abzustimmen.
              </p>
            </div>

            <div className="booking-success-points">
              <div className="success-point">
                <span className="success-point-title">Nächster Schritt</span>
                <span>Rückmeldung durch das Team</span>
              </div>
              <div className="success-point">
                <span className="success-point-title">Status</span>
                <span>Als Anfrage gespeichert</span>
              </div>
            </div>

            <button
              type="button"
              className="button button-secondary booking-success-button"
              onClick={handleNewRequest}
            >
              Neue Anfrage starten
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="booking-form"
            onSubmit={handleSubmit(onSubmit)}
            className="booking-form"
            noValidate
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="booking-progress"
              aria-label="Formularfortschritt"
            >
              <div className="booking-progress-meta">
                <p className="booking-progress-label">
                  Schritt {currentStep} von {totalSteps}
                </p>
                <p className="booking-progress-title">
                  {step === 0 ? "Kontaktdaten und Route" : "Umzugsdetails"}
                </p>
              </div>

              <div
                className="booking-progress-bar"
                aria-hidden="true"
              >
                <span
                  className="booking-progress-fill"
                  style={{ width: progressWidth }}
                />
              </div>
            </div>

            <AnimatePresence
              mode="wait"
              initial={false}
            >
              {step === 0 ? (
                <motion.div
                  key="step-1"
                  className="form-step"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="fullName">Vollständiger Name</label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Max Mustermann"
                        autoComplete="name"
                        aria-invalid={errors.fullName ? "true" : "false"}
                        aria-describedby={
                          errors.fullName ? "fullName-error" : undefined
                        }
                        {...register("fullName")}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone">Telefonnummer</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+49 170 1234567"
                        autoComplete="tel"
                        aria-invalid={errors.phone ? "true" : "false"}
                        aria-describedby={
                          errors.phone ? "phone-error" : undefined
                        }
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">E-Mail-Adresse</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="max@beispiel.de"
                        autoComplete="email"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        {...register("email")}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="moveDate">Umzugsdatum</label>
                      <input
                        id="moveDate"
                        type="date"
                        aria-invalid={errors.moveDate ? "true" : "false"}
                        aria-describedby={
                          errors.moveDate ? "moveDate-error" : undefined
                        }
                        {...register("moveDate")}
                      />
                      {errors.moveDate && (
                        <p
                          id="moveDate-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.moveDate.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="fromCity">Startort</label>
                      <input
                        id="fromCity"
                        type="text"
                        placeholder="Frankfurt am Main"
                        autoComplete="address-level2"
                        aria-invalid={errors.fromCity ? "true" : "false"}
                        aria-describedby={
                          errors.fromCity ? "fromCity-error" : undefined
                        }
                        {...register("fromCity")}
                      />
                      {errors.fromCity && (
                        <p
                          id="fromCity-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.fromCity.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="toCity">Zielort</label>
                      <input
                        id="toCity"
                        type="text"
                        placeholder="Berlin"
                        autoComplete="address-level2"
                        aria-invalid={errors.toCity ? "true" : "false"}
                        aria-describedby={
                          errors.toCity ? "toCity-error" : undefined
                        }
                        {...register("toCity")}
                      />
                      {errors.toCity && (
                        <p
                          id="toCity-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.toCity.message}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step-2"
                  className="form-step"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="moveSize">Umzugsgröße</label>
                      <Controller
                        name="moveSize"
                        control={control}
                        render={({ field }) => (
                          <FormSelect
                            id="moveSize"
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Bitte auswählen"
                            error={!!errors.moveSize}
                            options={[
                              { value: "1-zimmer", label: "1-Zimmer-Wohnung" },
                              { value: "2-zimmer", label: "2-Zimmer-Wohnung" },
                              { value: "3-zimmer", label: "3-Zimmer-Wohnung" },
                              {
                                value: "4plus-zimmer",
                                label: "4+ Zimmer / Haus",
                              },
                              { value: "buero", label: "Büro / Gewerbe" },
                            ]}
                          />
                        )}
                      />
                      {errors.moveSize && (
                        <p
                          id="moveSize-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.moveSize.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="serviceType">Leistung</label>
                      <Controller
                        name="serviceType"
                        control={control}
                        render={({ field }) => (
                          <FormSelect
                            id="serviceType"
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Bitte auswählen"
                            error={!!errors.serviceType}
                            options={[
                              { value: "privatumzug", label: "Privatumzug" },
                              { value: "bueroumzug", label: "Büroumzug" },
                              {
                                value: "verpackung",
                                label: "Verpackungsservice",
                              },
                              {
                                value: "montage",
                                label: "Montage & Demontage",
                              },
                              { value: "lagerung", label: "Lagerung" },
                              {
                                value: "fernumzug",
                                label: "Nah- oder Fernumzug",
                              },
                            ]}
                          />
                        )}
                      />
                      {errors.serviceType && (
                        <p
                          id="serviceType-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.serviceType.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field full-width">
                      <label htmlFor="notes">Zusätzliche Hinweise</label>
                      <textarea
                        id="notes"
                        rows={5}
                        placeholder="Zum Beispiel: Etage, Aufzug, Halteverbot, empfindliche Möbel oder gewünschte Uhrzeit."
                        {...register("notes")}
                      />
                    </div>

                    <div className="form-field full-width">
                      <label>Sicherheitsprüfung</label>
                      <Turnstile
                        ref={turnstileRef}
                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                        onSuccess={(token) => {
                          setCaptchaToken(token);
                          setValue("captchaToken", token, {
                            shouldValidate: true,
                            shouldDirty: true,
                          });
                          clearErrors("captchaToken");
                        }}
                        onExpire={() => {
                          setCaptchaToken("");
                          setValue("captchaToken", "", {
                            shouldValidate: true,
                            shouldDirty: true,
                          });
                        }}
                        onError={() => {
                          setCaptchaToken("");
                          setValue("captchaToken", "", {
                            shouldValidate: true,
                            shouldDirty: true,
                          });
                          setServerError(
                            "Die Sicherheitsprüfung konnte nicht geladen werden.",
                          );
                        }}
                        options={{
                          theme: "light",
                        }}
                      />
                      {errors.captchaToken && (
                        <p
                          className="error-text"
                          role="alert"
                        >
                          {errors.captchaToken.message}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {serverError ? (
              <p
                className="error-text"
                role="alert"
              >
                {serverError}
              </p>
            ) : null}

            <div className="form-actions">
              {step > 0 ? (
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={prevStep}
                >
                  Zurück
                </button>
              ) : (
                <div />
              )}

              {step < totalSteps - 1 ? (
                <button
                  type="button"
                  className="submit-button submit-button-inline"
                  onClick={nextStep}
                >
                  Weiter
                </button>
              ) : (
                <button
                  type="submit"
                  className="submit-button submit-button-inline"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting ? "true" : "false"}
                >
                  {isSubmitting ? "Wird gesendet..." : "Anfrage absenden"}
                </button>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/*"use client";

import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import FormSelect from "@/components/ui/form-select";
import { AnimatePresence, motion } from "motion/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingInput } from "@/lib/validations/booking";

const stepFields: Array<Array<keyof BookingInput>> = [
  ["fullName", "phone", "email", "moveDate", "fromCity", "toCity"],
  ["moveSize", "serviceType", "notes"],
];

type SuccessState = {
  name: string;
  moveDate: string;
  fromCity: string;
  toCity: string;
} | null;

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState("");
  const [successState, setSuccessState] = useState<SuccessState>(null);

  const currentStep = useMemo(() => step + 1, [step]);
  const totalSteps = stepFields.length;
  const progressWidth = `${(currentStep / totalSteps) * 100}%`;

  const {
    control,
    register,
    handleSubmit,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      moveDate: "",
      fromCity: "",
      toCity: "",
      moveSize: "",
      serviceType: "",
      notes: "",
    },
  });

  const nextStep = async () => {
    setServerError("");

    const fields = stepFields[step];
    const isValid = await trigger(fields);

    if (!isValid) return;
    setStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const prevStep = () => {
    setServerError("");
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = async (values: BookingInput) => {
    setServerError("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(
          data?.error || "Die Anfrage konnte nicht gesendet werden.",
        );
        return;
      }

      setSuccessState({
        name: values.fullName,
        moveDate: values.moveDate,
        fromCity: values.fromCity,
        toCity: values.toCity,
      });

      reset();
      setStep(0);
    } catch {
      setServerError("Beim Senden ist ein Fehler aufgetreten.");
    }
  };

  const handleNewRequest = () => {
    setSuccessState(null);
    setServerError("");
    setStep(0);
  };

  return (
    <div className="booking-form-shell">
      <AnimatePresence
        mode="wait"
        initial={false}
      >
        {successState ? (
          <motion.div
            key="success-state"
            className="booking-success"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="booking-success-icon"
              initial={{ scale: 0.7, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{
                delay: 0.08,
                duration: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                />
                <path d="M7 12.5 10.2 15.7 17.2 8.8" />
              </svg>
            </motion.div>

            <div className="booking-success-copy">
              <p className="booking-success-eyebrow">Anfrage gesendet</p>
              <h3>Vielen Dank, {successState.name}.</h3>
              <p>
                Ihre Umzugsanfrage für <strong>{successState.fromCity}</strong>{" "}
                nach <strong>{successState.toCity}</strong> am{" "}
                <strong>{successState.moveDate}</strong> wurde erfolgreich
                übermittelt.
              </p>
              <p className="booking-success-next">
                Unser Team meldet sich zeitnah bei Ihnen, um die Details zu
                bestätigen und das weitere Vorgehen mit Ihnen abzustimmen.
              </p>
            </div>

            <div className="booking-success-points">
              <div className="success-point">
                <span className="success-point-title">Nächster Schritt</span>
                <span>Rückmeldung durch das Team</span>
              </div>
              <div className="success-point">
                <span className="success-point-title">Status</span>
                <span>Als Anfrage gespeichert</span>
              </div>
            </div>

            <button
              type="button"
              className="button button-secondary booking-success-button"
              onClick={handleNewRequest}
            >
              Neue Anfrage starten
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="booking-form"
            onSubmit={handleSubmit(onSubmit)}
            className="booking-form"
            noValidate
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="booking-progress"
              aria-label="Formularfortschritt"
            >
              <div className="booking-progress-meta">
                <p className="booking-progress-label">
                  Schritt {currentStep} von {totalSteps}
                </p>
                <p className="booking-progress-title">
                  {step === 0 ? "Kontaktdaten und Route" : "Umzugsdetails"}
                </p>
              </div>

              <div
                className="booking-progress-bar"
                aria-hidden="true"
              >
                <span
                  className="booking-progress-fill"
                  style={{ width: progressWidth }}
                />
              </div>
            </div>

            <AnimatePresence
              mode="wait"
              initial={false}
            >
              {step === 0 ? (
                <motion.div
                  key="step-1"
                  className="form-step"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="fullName">Vollständiger Name</label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Max Mustermann"
                        autoComplete="name"
                        aria-invalid={errors.fullName ? "true" : "false"}
                        aria-describedby={
                          errors.fullName ? "fullName-error" : undefined
                        }
                        {...register("fullName")}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone">Telefonnummer</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+49 170 1234567"
                        autoComplete="tel"
                        aria-invalid={errors.phone ? "true" : "false"}
                        aria-describedby={
                          errors.phone ? "phone-error" : undefined
                        }
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">E-Mail-Adresse</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="max@beispiel.de"
                        autoComplete="email"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        {...register("email")}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="moveDate">Umzugsdatum</label>
                      <input
                        id="moveDate"
                        type="date"
                        aria-invalid={errors.moveDate ? "true" : "false"}
                        aria-describedby={
                          errors.moveDate ? "moveDate-error" : undefined
                        }
                        {...register("moveDate")}
                      />
                      {errors.moveDate && (
                        <p
                          id="moveDate-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.moveDate.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="fromCity">Startort</label>
                      <input
                        id="fromCity"
                        type="text"
                        placeholder="Frankfurt am Main"
                        autoComplete="address-level2"
                        aria-invalid={errors.fromCity ? "true" : "false"}
                        aria-describedby={
                          errors.fromCity ? "fromCity-error" : undefined
                        }
                        {...register("fromCity")}
                      />
                      {errors.fromCity && (
                        <p
                          id="fromCity-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.fromCity.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="toCity">Zielort</label>
                      <input
                        id="toCity"
                        type="text"
                        placeholder="Berlin"
                        autoComplete="address-level2"
                        aria-invalid={errors.toCity ? "true" : "false"}
                        aria-describedby={
                          errors.toCity ? "toCity-error" : undefined
                        }
                        {...register("toCity")}
                      />
                      {errors.toCity && (
                        <p
                          id="toCity-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.toCity.message}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step-2"
                  className="form-step"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="moveSize">Umzugsgröße</label>
                      <Controller
                        name="moveSize"
                        control={control}
                        render={({ field }) => (
                          <FormSelect
                            id="moveSize"
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Bitte auswählen"
                            error={!!errors.moveSize}
                            options={[
                              { value: "1-zimmer", label: "1-Zimmer-Wohnung" },
                              { value: "2-zimmer", label: "2-Zimmer-Wohnung" },
                              { value: "3-zimmer", label: "3-Zimmer-Wohnung" },
                              {
                                value: "4plus-zimmer",
                                label: "4+ Zimmer / Haus",
                              },
                              { value: "buero", label: "Büro / Gewerbe" },
                            ]}
                          />
                        )}
                      />
                      {errors.moveSize && (
                        <p
                          id="moveSize-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.moveSize.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="serviceType">Leistung</label>
                      <Controller
                        name="serviceType"
                        control={control}
                        render={({ field }) => (
                          <FormSelect
                            id="serviceType"
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Bitte auswählen"
                            error={!!errors.serviceType}
                            options={[
                              { value: "privatumzug", label: "Privatumzug" },
                              { value: "bueroumzug", label: "Büroumzug" },
                              {
                                value: "verpackung",
                                label: "Verpackungsservice",
                              },
                              {
                                value: "montage",
                                label: "Montage & Demontage",
                              },
                              { value: "lagerung", label: "Lagerung" },
                              {
                                value: "fernumzug",
                                label: "Nah- oder Fernumzug",
                              },
                            ]}
                          />
                        )}
                      />
                      {errors.serviceType && (
                        <p
                          id="serviceType-error"
                          className="error-text"
                          role="alert"
                        >
                          {errors.serviceType.message}
                        </p>
                      )}
                    </div>

                    <div className="form-field full-width">
                      <label htmlFor="notes">Zusätzliche Hinweise</label>
                      <textarea
                        id="notes"
                        rows={5}
                        placeholder="Zum Beispiel: Etage, Aufzug, Halteverbot, empfindliche Möbel oder gewünschte Uhrzeit."
                        {...register("notes")}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {serverError ? (
              <p
                className="error-text"
                role="alert"
              >
                {serverError}
              </p>
            ) : null}

            <div className="form-actions">
              {step > 0 ? (
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={prevStep}
                >
                  Zurück
                </button>
              ) : (
                <div />
              )}

              {step < totalSteps - 1 ? (
                <button
                  type="button"
                  className="submit-button submit-button-inline"
                  onClick={nextStep}
                >
                  Weiter
                </button>
              ) : (
                <button
                  type="submit"
                  className="submit-button submit-button-inline"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting ? "true" : "false"}
                >
                  {isSubmitting ? "Wird gesendet..." : "Anfrage absenden"}
                </button>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
*/
