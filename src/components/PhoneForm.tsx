import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { PHONE_ERROR, parseUaeMobile } from "../lib/phone";
import { Button } from "./Button";

/** Mobile number field from the hero and the closing invitation. Validates only: nothing leaves the page. */
export function PhoneForm({ action, tone, className = "" }: { action: string; tone: "primary" | "light"; className?: string }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const onDark = tone === "light";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setState(parseUaeMobile(value) ? "done" : "error");
  };

  return (
    <form onSubmit={submit} noValidate className={className}>
      <div className="flex flex-col gap-2 min-[480px]:flex-row">
        <div className={`flex min-h-13 grow items-center gap-2.5 rounded-card bg-white px-5 text-ink focus-within:outline-2 focus-within:outline-offset-2 ${onDark ? "focus-within:outline-white" : "focus-within:outline-iris"}`}>
          <bdi dir="ltr" className="font-semibold leading-normal">
            +971
          </bdi>
          <input
            type="tel"
            aria-label="رقم الجوال"
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={18}
            placeholder="رقم الجوال"
            value={value}
            aria-invalid={state === "error"}
            aria-describedby={`${id}-note`}
            onChange={(e) => {
              setValue(e.target.value);
              setState("idle");
            }}
            className="h-13 w-full min-w-0 bg-transparent text-right leading-normal outline-none placeholder:text-slate"
          />
        </div>
        <Button type="submit" tone={tone}>
          {action}
        </Button>
      </div>
      <p id={`${id}-note`} role="status" className={`text-sm leading-relaxed ${state === "idle" ? "" : "mt-3"} ${onDark ? "text-white" : state === "error" ? "text-alert" : "text-ink"}`}>
        {state === "error" && PHONE_ERROR}
        {state === "done" && (
          <>
            الرقم صحيح. هذا نموذج تجريبي: لم يُرسل أي رابط ولم يُحفظ رقمك.{" "}
            <Link to="/open-account" className="font-semibold underline underline-offset-4">
              شاهد خطوات فتح الحساب
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
