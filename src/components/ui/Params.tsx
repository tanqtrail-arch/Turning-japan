import type { ParamValues, ParamKey } from "../../types";
import { PARAM_LABELS, PARAM_ICONS } from "../../data/constants";
import { PBar } from "./PBar";

interface Props {
  p: ParamValues;
  accent: string;
}

const KEYS: ParamKey[] = ["ec", "mi", "cu", "di"];

export function Params({ p, accent }: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 20px" }}>
      {KEYS.map((k, i) => (
        <PBar
          key={k}
          label={PARAM_LABELS[k]}
          val={p[k]}
          icon={PARAM_ICONS[k]}
          accent={accent}
          delay={0.25 + i * 0.05}
        />
      ))}
      <div style={{ gridColumn: "1/-1" }}>
        <PBar label={PARAM_LABELS.mo} val={p.mo} icon={PARAM_ICONS.mo} accent={accent} delay={0.45} />
      </div>
    </div>
  );
}
