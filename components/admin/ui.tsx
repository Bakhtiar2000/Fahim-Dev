/** Small shared building blocks for the admin dashboard forms. */

export function Panel({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="comic-panel bg-panel p-5 shadow-[6px_6px_0_#000]">
      {title ? (
        <h2 className="font-comic text-2xl tracking-wide text-neon mb-4">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}

export function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-semibold text-paper/80">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-md border-2 border-black bg-night px-3 py-2 text-paper outline-none focus:border-neon"
      />
    </label>
  );
}

export function Area({
  label,
  name,
  defaultValue,
  rows = 3,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-semibold text-paper/80">{label}</span>
      <textarea
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        className="w-full rounded-md border-2 border-black bg-night px-3 py-2 text-paper outline-none focus:border-neon"
      />
      {hint ? <span className="mt-1 block text-xs text-paper/50">{hint}</span> : null}
    </label>
  );
}

export function SaveButton({ children = "SAVE" }: { children?: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="comic-panel border-[3px] cursor-pointer bg-neon px-4 py-1.5 font-comic tracking-wider text-night hover:bg-neon-bright"
    >
      {children}
    </button>
  );
}

export function DangerButton({
  children = "DELETE",
  formAction,
}: {
  children?: React.ReactNode;
  formAction?: (formData: FormData) => void | Promise<void>;
}) {
  return (
    <button
      type="submit"
      formAction={formAction}
      className="comic-panel border-[3px] cursor-pointer bg-night px-4 py-1.5 font-comic tracking-wider text-danger-bright hover:text-danger"
    >
      {children}
    </button>
  );
}

/** Success / failure banner driven by ?saved=1 / ?error=... query params. */
export function StatusBanner({
  saved,
  error,
}: {
  saved?: string;
  error?: string;
}) {
  if (error === "db") {
    return (
      <p className="comic-panel border-[3px] bg-night px-4 py-2 text-sm font-semibold text-danger-bright">
        Database write failed — is MONGODB_URI in .env pointing at a running
        MongoDB instance?
      </p>
    );
  }
  if (saved) {
    return (
      <p className="comic-panel border-[3px] bg-night px-4 py-2 text-sm font-semibold text-victory">
        Saved. The public site has been revalidated.
      </p>
    );
  }
  return null;
}

export function DbDownNotice() {
  return (
    <div className="comic-panel bg-panel p-5 shadow-[6px_6px_0_#000]">
      <h2 className="font-comic text-2xl tracking-wide text-danger-bright">
        DATABASE NOT CONNECTED
      </h2>
      <p className="mt-2 text-sm text-paper/80 leading-relaxed">
        Could not reach MongoDB using the <code className="text-neon">MONGODB_URI</code>{" "}
        in <code className="text-neon">.env</code> (it currently holds a dummy
        value). The public site keeps rendering the built-in default content.
        Replace the URI with your real connection string and reload this page
        to manage content here.
      </p>
    </div>
  );
}
