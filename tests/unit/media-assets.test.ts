import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  EXPERIMENT_DATASETS,
  getMediaBundleForContext,
  OFFLINE_LAB_VIDEOS,
  REAL_VISUAL_ASSETS,
  VERIFIED_YOUTUBE_VIDEOS,
} from "../../packages/educational-content/src/media";

const PUBLIC_ROOT = path.resolve(process.cwd(), "apps/web/public");

describe("Multimedia Registry & Real Asset Integrity", () => {
  it("contains 18 verified YouTube videos with valid 11-char IDs and cached local thumbnails", () => {
    expect(VERIFIED_YOUTUBE_VIDEOS.length).toBeGreaterThanOrEqual(18);
    for (const v of VERIFIED_YOUTUBE_VIDEOS) {
      expect(v.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      const thumbAbs = path.join(PUBLIC_ROOT, v.localThumbPath.replace(/^\//, ""));
      expect(fs.existsSync(thumbAbs), `Missing thumbnail ${thumbAbs}`).toBe(true);
      expect(fs.statSync(thumbAbs).size).toBeGreaterThan(1000);
    }
  });

  it("all authentic NASA/Wikimedia real images and animated GIFs exist in apps/web/public", () => {
    expect(REAL_VISUAL_ASSETS.length).toBeGreaterThanOrEqual(11);
    for (const a of REAL_VISUAL_ASSETS) {
      const abs = path.join(PUBLIC_ROOT, a.src.replace(/^\//, ""));
      expect(fs.existsSync(abs), `Missing visual asset ${abs}`).toBe(true);
      expect(fs.statSync(abs).size).toBeGreaterThan(5000);
    }
  });

  it("all offline H.264 MP4 lab video clips exist and have non-zero bytes", () => {
    expect(OFFLINE_LAB_VIDEOS.length).toBeGreaterThanOrEqual(7);
    for (const clip of OFFLINE_LAB_VIDEOS) {
      const abs = path.join(PUBLIC_ROOT, clip.videoSrc.replace(/^\//, ""));
      expect(fs.existsSync(abs), `Missing MP4 clip ${abs}`).toBe(true);
      expect(fs.statSync(abs).size).toBeGreaterThan(10_000);
    }
  });

  it("all downloadable CSV and JSON datasets exist, are non-empty, and parse validly", () => {
    expect(EXPERIMENT_DATASETS.length).toBeGreaterThanOrEqual(8);
    for (const ds of EXPERIMENT_DATASETS) {
      const csvAbs = path.join(PUBLIC_ROOT, ds.csvPath.replace(/^\//, ""));
      const jsonAbs = path.join(PUBLIC_ROOT, ds.jsonPath.replace(/^\//, ""));
      expect(fs.existsSync(csvAbs), `Missing CSV ${csvAbs}`).toBe(true);
      expect(fs.existsSync(jsonAbs), `Missing JSON ${jsonAbs}`).toBe(true);

      const csvText = fs.readFileSync(csvAbs, "utf-8");
      const csvLines = csvText.trim().split(/\r?\n/);
      expect(csvLines.length).toBeGreaterThanOrEqual(5);

      const parsed = JSON.parse(fs.readFileSync(jsonAbs, "utf-8"));
      expect(Array.isArray(parsed.rows)).toBe(true);
      expect(parsed.rows.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("resolves rich contextual media bundles for simulations and lessons", () => {
    const bundle = getMediaBundleForContext({ simSlug: "newton-second-law", subject: "physics" });
    expect(bundle.videos.length).toBeGreaterThanOrEqual(2);
    expect(bundle.clips.some((c) => c.id === "clip-newton2-mp4")).toBe(true);
    expect(bundle.datasets.some((d) => d.id === "ds-newton2-trials")).toBe(true);
  });
});
