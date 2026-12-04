"use client";

import { useMemo } from "react";
import { streetCrowd } from "@/lib/crowd";
import type { StreetLayout } from "@/lib/street";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { People } from "../people/People";
import type { Surfaces } from "../surfaces";
import { Cars } from "./Cars";
import { City } from "./City";
import { Facade } from "./Facade";
import { Lamps } from "./Lamps";

type Props = {
  layout: StreetLayout;
  name: { title: string; subtitle: string };
  palette: MuseumPalette;
  materials: MuseumMaterials;
  surfaces: Surfaces;
  reducedMotion: boolean;
};

/** Outside the exit: the museum's front, the pavement and its passers-by, the road, the city at nightfall. */
export function Street({ layout, name, palette, materials, surfaces, reducedMotion }: Props) {
  const people = useMemo(() => streetCrowd(layout), [layout]);
  return (
    <group>
      <City layout={layout} palette={palette} surfaces={surfaces} />
      <Facade layout={layout} title={name.title} subtitle={name.subtitle} palette={palette} materials={materials} surfaces={surfaces} />
      <Lamps layout={layout} palette={palette} materials={materials} />
      <Cars layout={layout} palette={palette} />
      <People people={people} group="street" reducedMotion={reducedMotion} />
    </group>
  );
}
