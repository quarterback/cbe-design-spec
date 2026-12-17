// A page heading with a lede. No label above the heading and no rotating
// words: the H1 says what the page is, and the lede says what you can do here.

type PageHeadingProps = {
  title: string;
  lede?: string;
};

export function PageHeading({ title, lede }: PageHeadingProps) {
  return (
    <header className="mb-8">
      <h1 className="text-cbe-page font-extrabold leading-tight text-foreground">{title}</h1>
      {lede ? <p className="mt-3 max-w-[68ch] text-cbe-title text-muted-foreground">{lede}</p> : null}
    </header>
  );
}
