-- AlterTable
ALTER TABLE "word_scene_relations" ADD COLUMN     "curated_gloss_zh" TEXT,
ADD COLUMN     "gloss_review_status" TEXT NOT NULL DEFAULT 'unreviewed',
ADD COLUMN     "gloss_source" TEXT;
