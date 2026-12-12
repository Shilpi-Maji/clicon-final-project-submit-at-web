"use client";
import { useEffect, type FormEvent } from "react";
import { toast } from "sonner";
import { Action } from "./Action";
import useAuthStore from "@/store/useAuthStore";
import { useSupportStore } from "@/store/useSupportStore";
import { saveRequestFns } from "@/service/helper/support.function";
import { getErrorMessage } from "@/service/helper/global.helper";

export function SupportRequests({ staff = false }: { staff?: boolean }) {
  const user = useAuthStore((state) => state.user);
  const { owner, rows, load, error } = useSupportStore();
  const key = user?.auth_user_id;
  useEffect(() => {
    if (key) void load(key, staff);
  }, [key, staff, load]);
  async function submit(event: FormEvent<HTMLFormElement>, id?: string) {
    event.preventDefault();
    if (!key) return;
    const form = event.currentTarget;
    try {
      await saveRequestFns(String(new FormData(form).get("text")).trim(), id);
      form.reset();
      await load(key, staff);
      toast.success(id ? "Reply saved" : "Question sent");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }
  return (
    <section className="mx-auto grid w-full max-w-3xl gap-4 px-4 py-8">
      <h2 className="text-2xl font-semibold">
        {staff ? "Customer questions" : "Ask customer support"}
      </h2>
      {!key ? (
        <Action href="/sign-in">Sign in to ask a question</Action>
      ) : (
        <>
          {!staff && (
            <form onSubmit={(e) => submit(e)} className="grid gap-3">
              <label className="grid gap-2">
                Your question
                <textarea
                  name="text"
                  className="rounded border p-3"
                  required
                  maxLength={1000}
                />
              </label>
              <Action type="submit">Send question</Action>
            </form>
          )}
          {error && <p role="alert">{error}</p>}
          {owner === key &&
            rows.map((row) => (
              <article key={row.id} className="space-y-2 rounded border p-4">
                <strong>{row.question}</strong>
                <p>{row.reply || "Awaiting reply"}</p>
                {staff && (
                  <form
                    onSubmit={(e) => submit(e, row.id)}
                    className="grid gap-2"
                  >
                    <label>
                      Reply{" "}
                      <input
                        name="text"
                        defaultValue={row.reply ?? ""}
                        required
                        maxLength={2000}
                        className="w-full rounded border p-2"
                      />
                    </label>
                    <Action type="submit">Save reply</Action>
                  </form>
                )}
              </article>
            ))}
        </>
      )}
    </section>
  );
}
