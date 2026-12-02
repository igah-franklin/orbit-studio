import type { Title as TitleData } from "./types";

/** Renders a [plain, emphasis] title pair; the emphasis takes the accent style. */
export default function Title({ value }: { value: TitleData }) {
  const [plain, emphasis] = value;
  return (
    <>
      {plain}
      {emphasis && (
        <>
          {" "}
          <em>{emphasis}</em>
        </>
      )}
    </>
  );
}
