import { useCallback, useEffect, useState } from "react";
import type { GeoResult } from "../types/weather";
import { placeKeyFromResult } from "../lib/placeKey";
import {
  MAX_SAVED_PLACES,
  loadActivePlace,
  loadSavedPlaces,
  persistActivePlace,
  persistSavedPlaces,
} from "../lib/placeStorage";

export function usePlaceSelection(fallback: GeoResult) {
  const [place, setPlace] = useState<GeoResult>(() => loadActivePlace(fallback));
  const [saved, setSaved] = useState<GeoResult[]>(() => loadSavedPlaces());

  useEffect(() => {
    persistActivePlace(place);
  }, [place]);

  useEffect(() => {
    persistSavedPlaces(saved);
  }, [saved]);

  const isSaved = useCallback(
    (p: GeoResult) =>
      saved.some((s) => placeKeyFromResult(s) === placeKeyFromResult(p)),
    [saved],
  );

  const toggleSaveCurrent = useCallback(() => {
    const key = placeKeyFromResult(place);
    setSaved((prev) => {
      const idx = prev.findIndex((s) => placeKeyFromResult(s) === key);
      if (idx >= 0) return prev.filter((_, i) => i !== idx);
      if (prev.length >= MAX_SAVED_PLACES) return [...prev.slice(1), place];
      return [...prev, place];
    });
  }, [place]);

  const removeSaved = useCallback((p: GeoResult) => {
    const key = placeKeyFromResult(p);
    setSaved((prev) => prev.filter((s) => placeKeyFromResult(s) !== key));
  }, []);

  return {
    place,
    setPlace,
    saved,
    isSaved: isSaved(place),
    toggleSaveCurrent,
    removeSaved,
  };
}
