import { supabase } from "./client";
import type {
  Survivor,
  Killer,
  Map as MapType,
  Cell,
  Card,
  Choice,
} from "@/lib/types";

export async function listSurvivors(): Promise<Survivor[]> {
  const { data, error } = await supabase
    .from("survivors")
    .select("*")
    .order("display_order");
  if (error) throw error;
  return data as Survivor[];
}

export async function listKillers(): Promise<Killer[]> {
  const { data, error } = await supabase
    .from("killers")
    .select("*")
    .order("display_order");
  if (error) throw error;
  return data as Killer[];
}

export async function listMaps(): Promise<MapType[]> {
  const { data, error } = await supabase
    .from("maps")
    .select("*")
    .order("display_order");
  if (error) throw error;
  return data as MapType[];
}

export async function getCellByKillerMap(
  killerId: string,
  mapId: string
): Promise<Cell | null> {
  const { data, error } = await supabase
    .from("cells")
    .select("*")
    .eq("killer_id", killerId)
    .eq("map_id", mapId)
    .maybeSingle();
  if (error) throw error;
  return data as Cell | null;
}

export async function listCardsForCell(cellId: string): Promise<Card[]> {
  const { data, error } = await supabase
    .from("cards")
    .select("*")
    .eq("cell_id", cellId);
  if (error) throw error;
  return data as Card[];
}

export async function listChoicesForCellSurvivor(
  cellId: string,
  survivorId: string
): Promise<Choice[]> {
  const { data, error } = await supabase
    .from("choices")
    .select("*")
    .eq("cell_id", cellId)
    .eq("survivor_id", survivorId);
  if (error) throw error;
  return data as Choice[];
}
