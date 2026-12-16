const EMBED_SRC =
  "https://embed.survcart.com?type=landing&co=u95pAzWGwEnV1doyT0m5&wsid=RAMiNT4aKO4fOdtOliAy&sel=VENeoI7x7g4iS6KFpiEt&wf=z8n3srLw7VODrG5jj7ja";

export function DocketShopEmbed() {
  return (
    <div>
      <p className="mb-4 text-sm text-foreground/75">
        Having trouble with the booking tool?{" "}
        <a href={EMBED_SRC} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">
          Open booking in a new tab
        </a>.
      </p>
      <iframe
        src={EMBED_SRC}
        title="Book a dumpster with Hoopers"
        className="block h-[900px] w-full rounded-2xl border border-line bg-white"
      />
    </div>
  );
}
